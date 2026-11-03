const crawlWebsite = require("../crawler/webCrawler");
const pool = require("../config/db");

const crawlAndSave = async (req, res) => {
    try {
        const { url } = req.body;

        // Validate URL
        if (!url) {
            return res.status(400).json({
                success: false,
                message: "Website URL is required"
            });
        }

        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                success: false,
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        // Crawl website
        const page = await crawlWebsite(url);

        // Extract domain
        const sourceDomain = parsedUrl.hostname;

        // Save website information and generate search vector
        const result = await pool.query(
            `INSERT INTO web_pages
            (url, title, headings, content, source_domain, search_vector)
            VALUES (
                $1, $2, $3, $4, $5,
                to_tsvector(
                    'english',
                    COALESCE($2::text, '') || ' ' ||
                    COALESCE(array_to_string($3::text[], ' '), '') || ' ' ||
                    COALESCE($4::text, '')
                )
            )
            ON CONFLICT (url)
            DO UPDATE SET
                title = EXCLUDED.title,
                headings = EXCLUDED.headings,
                content = EXCLUDED.content,
                source_domain = EXCLUDED.source_domain,
                search_vector = EXCLUDED.search_vector,
                crawled_at = CURRENT_TIMESTAMP
            RETURNING id`,
            [
                page.url,
                page.title,
                page.headings,
                page.content,
                sourceDomain
            ]
        );

        res.status(200).json({
            success: true,
            message: "Website crawled and saved successfully",
            pageId: result.rows[0].id
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { crawlAndSave };