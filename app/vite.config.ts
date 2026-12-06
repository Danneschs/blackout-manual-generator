import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	// Load env file based on `mode` in the current working directory.
	const env = loadEnv(mode, process.cwd(), "");

	// In dev mode always use "/", in production use env variable or "/"
	const BASE_PATH = mode === "development" ? "/" : env.VITE_BASE_PATH || "/";

	return {
		plugins: [
			react(),
			{
				name: "generate-htaccess",
				closeBundle() {
					const htaccessContent = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase ${BASE_PATH}
  
  # Don't rewrite files or directories
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Rewrite everything else to index.html
  RewriteRule ^ index.html [L]
</IfModule>

# Force UTF-8 encoding
AddDefaultCharset UTF-8

# Set correct MIME types
<IfModule mod_mime.c>
  AddType application/javascript .js
  AddType text/css .css
  AddType image/png .png
  AddType font/ttf .ttf
  AddCharset UTF-8 .html
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>
`;
					fs.writeFileSync(path.resolve(__dirname, "dist/.htaccess"), htaccessContent);
				},
			},
		],
		server: {
			//host: true, //makes --host work
			proxy: {
				"/api": {
					target: "http://localhost:3001",
					changeOrigin: true,
				},
			},
		},
		base: BASE_PATH,
		resolve: {
			alias: {
				"@src": path.resolve(__dirname, "./frontend"),
				"@atoms": path.resolve(__dirname, "./frontend/atoms"),
				"@components": path.resolve(__dirname, "./frontend/components"),
				"@pages": path.resolve(__dirname, "./frontend/pages"),
				"@css": path.resolve(__dirname, "./frontend/css"),
				"@data": path.resolve(__dirname, "./data"),
			},
		},
		build: {
			rollupOptions: {
				output: {
					manualChunks: {
						// React core
						"react-vendor": ["react", "react-dom", "react-router-dom"],
						// MUI components
						"mui-vendor": ["@mui/material", "@emotion/react", "@emotion/styled"],
					},
				},
			},
			chunkSizeWarningLimit: 1000,
			assetsInlineLimit: 0,
		},
	};
});
