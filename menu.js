document.addEventListener("DOMContentLoaded", function(){
	// Mobile menu (slide-in panel)
	var trigger = document.querySelector(".sidenav-trigger");
	var menu = document.getElementById("nav-mobile");
	if(!trigger || !menu) return;

	// Move the panel out of the blurred nav so it can cover the whole screen
	document.body.appendChild(menu);
	var overlay = document.createElement("div");
	overlay.className = "sidenav-overlay";
	document.body.appendChild(overlay);

	function setOpen(open, viaKeyboard){
		menu.classList.toggle("open", open);
		overlay.classList.toggle("open", open);
		document.body.classList.toggle("menu-open", open);
		trigger.setAttribute("aria-expanded", open ? "true" : "false");
		if(open && viaKeyboard){
			var first = menu.querySelector("a");
			if(first) first.focus();
		}
	}

	trigger.addEventListener("click", function(e){ setOpen(!menu.classList.contains("open"), e.detail === 0); });
	overlay.addEventListener("click", function(){ setOpen(false); });
	document.addEventListener("keydown", function(e){
		if(e.key === "Escape" && menu.classList.contains("open")){
			setOpen(false);
			trigger.focus();
		}
	});
});
