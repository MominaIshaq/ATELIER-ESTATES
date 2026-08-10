const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({width: 1280, height: 800});
  await page.goto('http://localhost:5175/', {waitUntil: 'networkidle2'});
  await new Promise(r => setTimeout(r, 5000));
  const mv = await page.$('model-viewer');
  if (mv) {
    await mv.scrollIntoView();
    await new Promise(r => setTimeout(r, 3000));
    await mv.screenshot({path: 'model_view.png'});
  } else {
    await page.screenshot({path: 'model_view.png', fullPage: true});
  }
  await browser.close();
})();
