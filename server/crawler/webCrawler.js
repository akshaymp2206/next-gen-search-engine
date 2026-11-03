const axios = require("axios");
const cheerio = require("cheerio");

async function crawlWebsite(url) {
    try {
        const response = await axios.get(url, {
            timeout: 10000,
            headers: {
                "User-Agent": "NovaSearchBot/1.0"
            }
        });

        const $ = cheerio.load(response.data);

        // Extract page title
        const title = $("title").text().trim();

        // Extract headings
        const headings = [];

        $("h1, h2, h3").each((index, element) => {
            const heading = $(element).text().trim();

            if (heading) {
                headings.push(heading);
            }
        });

        // Remove unnecessary elements
        $("script, style, nav, footer, header, noscript").remove();

        // Extract main content
        const content = $("main, article").first().length
            ? $("main, article").first().text()
            : $("body").text();

        const cleanContent = content
            .replace(/\s+/g, " ")
            .trim();

        return {
            url,
            title,
            headings,
            content: cleanContent
        };

    } catch (error) {
        throw new Error(`Unable to crawl website: ${error.message}`);
    }
}

module.exports = crawlWebsite;