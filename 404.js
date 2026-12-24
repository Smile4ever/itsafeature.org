// Translates 404.html: language of the address, then of the browser, otherwise English
(function () {
	var texts = {
		nl: {
			tagline: 'Passie voor technologie', home: 'Home', media: 'In de media', contact: 'Contact',
			title: 'Pagina niet gevonden',
			lead: 'Deze pagina bestaat niet (meer). Misschien werd ze verplaatst of verwijderd.',
			button: 'Naar de homepage',
			bioTitle: 'Bio',
			bio: 'Ik ben een gepassioneerd softwareontwikkelaar woonachtig in Melsele, België. Donaties worden erg geapprecieerd.',
			paypal: 'Doneren via PayPal', liberapay: 'Doneren via Liberapay',
			links: 'Snelle links', sitemap: 'Sitemap', linux: 'Linux (archief)',
			touch: 'In contact blijven', license: 'Licentie',
			menuLabel: 'Menu openen', languageLabel: 'Taal veranderen'
		},
		es: {
			tagline: 'Pasión por la tecnología', home: 'Inicio', media: 'En los medios', contact: 'Contacto',
			title: 'Página no encontrada',
			lead: 'Esta página no existe (ya). Puede que se haya movido o eliminado.',
			button: 'Ir a la página de inicio',
			bioTitle: 'Biografía',
			bio: 'Soy un desarrollador de software apasionado que vive en Melsele, Bélgica. Las donaciones son muy bienvenidas.',
			paypal: 'Donar con PayPal', liberapay: 'Donar con Liberapay',
			links: 'Enlaces rápidos', sitemap: 'Mapa del sitio', linux: 'Linux (archivo)',
			touch: 'Sigamos en contacto', license: 'Licencia',
			menuLabel: 'Abrir menú', languageLabel: 'Cambiar idioma'
		},
		af: {
			tagline: 'Passie vir tegnologie', home: 'Home', media: 'In die media', contact: 'Kontak',
			title: 'Bladsy nie gevind nie',
			lead: 'Hierdie bladsy bestaan nie (meer) nie. Dit is dalk geskuif of verwyder.',
			button: 'Na die tuisblad',
			bioTitle: 'Bio',
			bio: "Ek is 'n gepassioneerde sagteware-ontwikkelaar woonagtig in Melsele, België. Skenkings word baie waardeer.",
			paypal: 'Skenk met PayPal', liberapay: 'Skenk met Liberapay',
			links: 'Vinnige skakels', sitemap: 'Sitemap', linux: 'Linux (argief)',
			touch: 'Bly in kontak', license: 'Lisensie',
			menuLabel: 'Kieslys oopmaak', languageLabel: 'Verander taal'
		}
	};
	// Pages whose folder name differs from the English one
	var folders = {
		nl: { license: 'licentie' },
		es: {},
		af: { license: 'lisensie', contact: 'kontak' }
	};

	function pickLanguage() {
		var match = location.pathname.match(/^\/(nl|en|es|af)(\/|$)/i);
		if (match) return match[1].toLowerCase();
		var preferred = navigator.languages || [navigator.language || ''];
		for (var i = 0; i < preferred.length; i++) {
			var code = preferred[i].slice(0, 2).toLowerCase();
			if (/^(nl|en|es|af)$/.test(code)) return code;
		}
		return 'en';
	}

	var lang = pickLanguage();
	var t = texts[lang];
	if (!t) return; // the page is already in English

	document.documentElement.lang = lang;
	document.title = t.title + ' | Geoffrey De Belie';
	document.querySelectorAll('[data-t]').forEach(function (el) {
		el.textContent = t[el.getAttribute('data-t')];
	});
	document.querySelectorAll('nav a[href^="/en/"], .error-page a[href^="/en/"], footer a[href^="/en/"]').forEach(function (a) {
		var folder = a.getAttribute('href').split('/')[2];
		a.setAttribute('href', '/' + lang + '/' + (folder ? (folders[lang][folder] || folder) + '/' : ''));
	});
	document.querySelector('.sidenav-trigger').setAttribute('aria-label', t.menuLabel);
	var switcher = document.querySelector('#language-switcher a');
	switcher.title = t.languageLabel;
	switcher.querySelector('img').alt = t.languageLabel;
})();
