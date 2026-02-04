import express from "express";
import { chromium } from "playwright";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
	res.json({ status: "ok", message: "PDF server is running" });
});

// PDF generation endpoint
app.post("/api/generate-pdf", async (req, res) => {
	let browser = null;

	try {
		const { html } = req.body;

		if (!html) {
			return res.status(400).json({ error: "HTML content is required" });
		}

		// Launch Playwright browser
		browser = await chromium.launch({
			headless: true,
			args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
		});

		const page = await browser.newPage();

		// Set content and wait for any resources to load
		await page.setContent(html, {
			waitUntil: "networkidle",
		});

		// Generate PDF
		const pdfBuffer = await page.pdf({
			format: "A4",
			margin: {
				top: "13mm",
				right: "13mm",
				bottom: "13mm",
				left: "13mm",
			},
			printBackground: true,
			preferCSSPageSize: false,
		});

		// Close browser
		await browser.close();
		browser = null;

		// Send PDF as response
		res.set({
			"Content-Type": "application/pdf",
			"Content-Disposition": 'attachment; filename="vysledek.pdf"',
			"Content-Length": pdfBuffer.length,
		});

		res.send(pdfBuffer);
	} catch (error) {
		console.error("Error generating PDF:", error);

		if (browser) {
			await browser.close();
		}

		res.status(500).json({
			error: "Failed to generate PDF",
			message: error.message,
		});
	}
});

app.listen(PORT, () => {
	console.log(`PDF server is running on http://localhost:${PORT}`);
});
