<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
				xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
	<xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
	<xsl:template match="/">
		<html>
			<head>
				<title>Sitemap</title>
				<meta charset="utf-8" />
				<style type="text/css">
					@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&amp;display=swap");
					:root { --bg: #fbfbfa; --text: #111318; --muted: #6b7080; --line: #e7e7ea; --hover: #f3f3f5; --accent: #4c3fe0; color-scheme: light; }
					@media (prefers-color-scheme: dark) { :root { --bg: #0d0e12; --text: #ececf1; --muted: #9a9fae; --line: #23252d; --hover: #16171d; --accent: #9d94ff; color-scheme: dark; } }
					body { margin: 0; background: var(--bg); color: var(--text); font-family: "Inter", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
					header { border-bottom: 1px solid var(--line); }
					header div, #content { width: 90%; max-width: 1080px; margin: 0 auto; }
					header div { height: 64px; display: flex; align-items: center; }
					header a { color: var(--text); font-weight: 700; text-decoration: none; }
					#content { padding: 3.5rem 0 5rem; }
					h1 { font-size: 2.8rem; font-weight: 800; letter-spacing: -.04em; margin: 0 0 .6rem; }
					.expl { color: var(--muted); font-size: 1.1rem; margin: 0 0 2rem; }
					#sitemap { width: 100%; border-collapse: collapse; font-size: .92rem; }
					th { text-align: left; font-size: .75rem; font-weight: 600; text-transform: uppercase; letter-spacing: .07em; color: var(--muted); padding: 0 1.5rem .7rem 0; border-bottom: 1px solid var(--line); }
					td { padding: .7rem 1.5rem .7rem 0; border-bottom: 1px solid var(--line); color: var(--muted); white-space: nowrap; }
					td:first-child { white-space: normal; width: 100%; }
					tbody tr:hover td { background: var(--hover); }
					td a { color: var(--text); text-decoration: none; }
					td a:hover { color: var(--accent); }
				</style>
			</head>
			<body>
				<header><div><a href="/">Geoffrey De Belie</a></div></header>
				<div id="content">
					<h1>Sitemap</h1>
					<p class="expl">
						Deze sitemap bevat <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> pagina's.
					</p>			
					<table id="sitemap" cellpadding="3">
						<thead>
							<tr>
								<th>URL</th>
								<th>Prioriteit</th>
								<th>Frequentie</th>
								<th>Laatst gewijzigd</th>
							</tr>
						</thead>
						<tbody>
							<xsl:variable name="lower" select="'abcdefghijklmnopqrstuvwxyz'"/>
							<xsl:variable name="upper" select="'ABCDEFGHIJKLMNOPQRSTUVWXYZ'"/>
							<xsl:for-each select="sitemap:urlset/sitemap:url">
								<tr>
									<td>
										<xsl:variable name="itemURL">
											<xsl:value-of select="sitemap:loc"/>
										</xsl:variable>
										<a href="{$itemURL}">
											<xsl:value-of select="sitemap:loc"/>
										</a>
									</td>
									<td>
										<xsl:value-of select="concat(sitemap:priority*100,'%')"/>
									</td>
									<td>
										<xsl:value-of select="concat(translate(substring(sitemap:changefreq, 1, 1),concat($lower, $upper),concat($upper, $lower)),substring(sitemap:changefreq, 2))"/>
									</td>
									<td>
										<xsl:value-of select="concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)))"/>
									</td>
								</tr>
							</xsl:for-each>
						</tbody>
					</table>
				</div>
			</body>
		</html>
	</xsl:template>
</xsl:stylesheet>