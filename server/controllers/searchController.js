const pool = require("../config/db");

const searchPages = async (req, res) => {
    try {
        const query = req.query.q;

        if (!query || !query.trim()) {
            return res.status(400).json({
                success: false,
                message: "Search query is required"
            });
        }

        const result = await pool.query(
            `SELECT
                id,
                url,
                title,
                headings,
                content,
                source_domain,
                ts_rank(
                    search_vector,
                    plainto_tsquery('english', $1)
                ) AS relevance
            FROM web_pages
            WHERE search_vector @@ plainto_tsquery('english', $1)
            ORDER BY relevance DESC
            LIMIT 10`,
            [query]
        );

        res.status(200).json({
            success: true,
            query: query,
            totalResults: result.rows.length,
            results: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { searchPages };