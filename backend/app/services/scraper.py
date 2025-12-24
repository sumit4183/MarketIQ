import sys
import json
import requests
from bs4 import BeautifulSoup
from datetime import datetime
import hashlib

import subprocess

def scrape_events(d1, d2):
    url = f"https://tradingeconomics.com/calendar?d1={d1}&d2={d2}"
    
    try:
        # Use curl to fetch content
        cmd = [
            "curl", "-s", "-L", "-g",
            "-H", "User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            url
        ]
        
        sys.stderr.write(f"DEBUG: Scraper Command: {cmd}\n")
        
        # Sanitize environment
        
        # Sanitize environment
        env = os.environ.copy()
        env.pop('http_proxy', None)
        env.pop('https_proxy', None)
        env.pop('HTTP_PROXY', None)
        env.pop('HTTPS_PROXY', None)
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=15, env=env)
        
        if result.returncode != 0:
            return []
            
        html_content = result.stdout
        soup = BeautifulSoup(html_content, 'html.parser')
        table = soup.find('table', id='calendar')
        
        if not table:
            return []

        rows = table.find_all('tr')
        events = []
        # Default to d1 as start date for parsing context
        current_date = datetime.strptime(d1, "%Y-%m-%d")
        
        for row in rows:
            cells = row.find_all(['td', 'th'])
            if not cells:
                continue

            # Check for Date Header
            first_cell_text = cells[0].get_text(strip=True)
            if "202" in first_cell_text:
                clean_text = " ".join(first_cell_text.split())
                for fmt in ["%A %B %d %Y", "%A %B %d", "%B %d %Y"]:
                    try:
                        parsed_date = datetime.strptime(clean_text, fmt)
                        if parsed_date.year == 1900:
                            parsed_date = parsed_date.replace(year=current_date.year)
                        current_date = parsed_date
                        break
                    except:
                        continue
                continue

            # Parse Event Row
            if len(cells) > 4:
                country_text = cells[1].get_text(strip=True)
                if country_text not in ['US', 'EU', 'GB', 'JP', 'CN', 'CA', 'AU', 'CH', 'DE', 'FR', 'IT', 'ES', 'NZ']:
                    continue
                    
                event_time_str = cells[0].get_text(strip=True)
                event_name = cells[4].get_text(strip=True)
                
                # Parse Time
                event_dt = current_date
                try:
                    if ":" in event_time_str:
                        t_obj = datetime.strptime(event_time_str, "%I:%M %p")
                        event_dt = current_date.replace(hour=t_obj.hour, minute=t_obj.minute)
                except:
                    pass
                
                # Categorize
                category = "General"
                impact = "Low"
                name_lower = event_name.lower()
                
                if "gdp" in name_lower: impact = "High"
                elif "cpi" in name_lower or "inflation" in name_lower or "ppi" in name_lower or "pce" in name_lower: impact = "High"
                elif "unemployment" in name_lower or "payroll" in name_lower or "job" in name_lower: impact = "High"
                elif "rate" in name_lower and ("fed" in name_lower or "bank" in name_lower or "interest" in name_lower or "decision" in name_lower): impact = "High"
                elif "retail" in name_lower or "spending" in name_lower: impact = "Medium"
                elif "confidence" in name_lower or "sentiment" in name_lower: impact = "Medium"
                elif "manufacturing" in name_lower or "industrial" in name_lower or "pmi" in name_lower: impact = "Medium"
                elif "trade" in name_lower or "export" in name_lower or "import" in name_lower: impact = "Medium"
                elif "housing" in name_lower or "home" in name_lower: impact = "Medium"

                actual = cells[5].get_text(strip=True) if len(cells) > 5 else "-"
                previous = cells[6].get_text(strip=True) if len(cells) > 6 else "-"
                forecast = cells[8].get_text(strip=True) if len(cells) > 8 else "-"

                # Deterministic ID
                id_str = f"{event_name}-{event_dt.isoformat()}"
                id_hash = hashlib.md5(id_str.encode()).hexdigest()
                
                # Filter by requested date range
                start_dt = datetime.strptime(d1, "%Y-%m-%d")
                end_dt = datetime.strptime(d2, "%Y-%m-%d")
                
                # Compare dates (ignoring time for start/end boundaries if needed, but strict comparison is safer)
                # Set start_dt to beginning of day, end_dt to end of day? 
                # The input d1/d2 are YYYY-MM-DD.
                # event_dt has time.
                
                if start_dt.date() <= event_dt.date() <= end_dt.date():
                    events.append({
                        "id": f"te-{id_hash}",
                        "date": event_dt.isoformat(),
                        "event": event_name,
                        "country": country_text,
                        "impact": impact,
                        "actual": actual,
                        "forecast": forecast,
                        "previous": previous
                    })
        
        return events

    except Exception as e:
        return []

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("[]")
        sys.exit(1)
    
    d1 = sys.argv[1]
    d2 = sys.argv[2]
    import os
    sys.stderr.write(f"DEBUG: Scraper Env: {json.dumps(dict(os.environ))}\n")
    sys.stderr.write(f"DEBUG: Scraper Args: {sys.argv}\n")
    sys.stderr.write(f"DEBUG: Scraper URL: https://tradingeconomics.com/calendar?d1={d1}&d2={d2}\n")
    
    events = scrape_events(d1, d2)
    print(json.dumps(events))
