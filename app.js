const $ = (id) => document.getElementById(id);
const provider = $("provider");
const status = $("status");
const marks = {"Bank of America":"BA","Chase":"CH","Wells Fargo":"WF","Citibank":"C","PayPal":"P","Wise":"W","Stripe":"S","Cash App":"CA","OPay":"O","Moniepoint":"M","GTBank":"GT","Access Bank":"AB","Zenith Bank":"Z","UBA":"UBA","FirstBank":"FB","Other provider":"•"};
let count = 0;

function moneyText(){
  const amount = $("amount").value.trim();
  return amount ? `${$("currency").value} ${Number(amount).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}` : "—";
}
function updatePreview(){
  const bank = provider.value;
  const person = $("recipient").value.trim() || "Customer";
  const state = status.value;
  const failed = state === "failed";
  $("providerLogo").textContent = marks[bank] || "•";
  $("emailProvider").textContent = bank;
  $("previewName").textContent = person;
  $("previewAmount").textContent = moneyText();
  $("previewReference").textContent = $("reference").value.trim() ? `Reference: ${$("reference").value.trim()}` : "No reference supplied";
  $("emailHeadline").textContent = failed ? "There is an update about your payment" : "Your payment update is pending";
  $("emailCopy").textContent = failed
    ? "The payment attempt associated with the selected provider has been reported as unsuccessful. Please check your account or contact the provider directly."
    : "A payment update associated with the selected provider is awaiting confirmation. Please check your account directly for the authoritative status.";
  $("previewNote").textContent = $("note").value.trim() || "We’ll share another update when more information is available.";
  $("smsPreview").textContent = failed
    ? `Beast Philanthropy: An update associated with ${bank} reports that the payment attempt was unsuccessful. Check your account directly. This is not a bank-issued message.`
    : `Beast Philanthropy: A payment update associated with ${bank} is pending confirmation. Check your account directly. This is not a bank-issued message.`;
}
["provider","status","recipient","amount","currency","reference","note"].forEach(id => $(id).addEventListener("input",updatePreview));
$("notificationForm").addEventListener("submit",e=>{
  e.preventDefault(); updatePreview();
  const email = $("sendEmail").checked, sms = $("sendSms").checked;
  if(!email && !sms){alert("Select at least one notification channel.");return;}
  if(email && !$("email").value.trim()){alert("Enter an email address or deselect Email.");return;}
  if(sms && !$("phone").value.trim()){alert("Enter a phone number or deselect SMS.");return;}
  count++;
  $("historyCount").textContent = `${count} item${count===1?"":"s"}`;
  const li = document.createElement("li");
  li.textContent = `${new Date().toLocaleTimeString()} · ${$("recipient").value.trim()} · ${provider.value} · Preview created (${[email?"Email":"",sms?"SMS":""].filter(Boolean).join(" + ")})`;
  const list = $("historyList");
  if(count===1) list.innerHTML="";
  list.prepend(li);
});
$("year").textContent = new Date().getFullYear();
updatePreview();