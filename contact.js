// Contact form via Web3Forms (https://web3forms.com)
// The access key is public by design: it only lets people send mail to you.
var WEB3FORMS_ACCESS_KEY = "f852cf7c-214b-4b2b-8a9a-b717457098f9";

document.addEventListener("DOMContentLoaded", function(){
	var form = document.getElementById("cf");
	if(!form) return;
	var status = document.getElementById("cf-status");
	var button = form.querySelector('[type="submit"]');

	function show(msg, isError){
		status.textContent = msg;
		status.className = isError ? "error" : "ok";
		status.hidden = false;
	}

	form.addEventListener("submit", function(e){
		e.preventDefault();
		var data = new FormData(form);
		data.append("access_key", WEB3FORMS_ACCESS_KEY);
		button.disabled = true;
		show(form.dataset.msgSending, false);

		fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
			.then(function(r){ return r.json(); })
			.then(function(json){
				if(json.success){
					form.hidden = true;
					show(form.dataset.msgSuccess, false);
				} else {
					show(form.dataset.msgError, true);
					button.disabled = false;
				}
			})
			.catch(function(){
				show(form.dataset.msgError, true);
				button.disabled = false;
			});
	});
});
