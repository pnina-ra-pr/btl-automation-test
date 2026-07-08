import asyncio
from mcp.server.fastmcp import FastMCP
from playwright.async_api import async_playwright

mcp = FastMCP("Israel-Weather-Automation")

browser = None
page = None
pw = None


async def init_browser():
    global browser, page, pw
    if page is None:
        pw = await async_playwright().start()
        browser = await pw.chromium.launch(headless=True)
        page = await browser.new_page()


@mcp.tool()
async def open_weather_forecast_israel():
    """Open weather forecast website"""
    await init_browser()
    await page.goto("https://www.weather2day.co.il/forecast", wait_until="domcontentloaded")
    await page.wait_for_timeout(1000)
    return "forecast page opened"


@mcp.tool()
async def enter_weather_forecast_city_israel(city_name: str):
    """Type city name into search box"""
    await init_browser()

    search_box = page.locator("#city_search_forecast")
    await search_box.click()
    await search_box.fill(city_name)

    # allow dropdown to appear
    await page.wait_for_timeout(800)

    return f"entered city {city_name}"


@mcp.tool()
async def select_weather_forecast_city_israel():
    """Select first city from dropdown"""
    await init_browser()

    # try keyboard navigation first (most stable across autocomplete widgets)
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")

    # wait for results page to load
    await page.wait_for_timeout(1500)

    return "city selected"


@mcp.tool()
async def get_weather_forecast_content():
    """Extract ONLY relevant weather information from page"""

    await init_browser()

    # נסיון לתפוס רק את אזור התחזית (תצטרך להתאים לפי האתר בפועל)
    selectors = [
        "#ims-forecast-container",
        ".weather-forecast",
        ".city-forecast",
        ".forecast-container"
    ]

    text = None

    for sel in selectors:
        loc = page.locator(sel)
        if await loc.count() > 0:
            text = await loc.first.inner_text()
            break

    # fallback אם לא נמצא selector
    if not text:
        text = await page.locator("body").inner_text()

    # ניקוי רעש בסיסי
    lines = []
    for line in text.split("\n"):
        line = line.strip()
        if not line:
            continue
        if any(x in line.lower() for x in ["menu", "login", "copyright", "cookie"]):
            continue
        lines.append(line)

    return f"WEATHER_DATA:\n{lines}"

if __name__ == "__main__":
    mcp.run()