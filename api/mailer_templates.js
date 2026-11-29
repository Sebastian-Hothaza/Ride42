const welcomeUser =
	`<body>
	<div class="default-style">
	<h3>Hello {name},</h3>
	I wanted to take a moment to welcome you to Ride42, tell you a bit about myself and explain how our trackdays are run! 😊


	<h3>Welcome to Ride42!</h3>
	At Ride42, we have 3 core principles. First, we want to foster an environment where new riders feel welcome and at home. We are centered around building relationships within the community and creating long lasting memories. 
	Second, we want to lower the barrier of entry for the sport and make it accessible. It’s no secret that motorsports are not a cheap hobby, however, we aim to mitigate that by providing competitive pricing and excellent value. 
	Lastly, we want to provide our members with the right tools to continually develop their skills. This will be done through our coaching system and carefully selected partnerships with organizations that share our values and can benefit our community. 
	We also welcome you to join our <a href="https://www.facebook.com/groups/ride42">Facebook page</a> and to follow us on Instagram <a href="https://www.instagram.com/ride42_official">@ride42_official</a>

	<h3>How our trackdays work</h3>
	I am proud to offer a first for Ontario trackdays; a QR based express check in! At your first Ride42 trackday, you will receive a QR sticker to place on your windshield. For all future events you pre-register for, you no longer need to check-in when 
	arriving! Once you arrive, you can go directly to tech inspection where your QR code will be scanned and you will be automatically checked in. Your QR code is unique to you and your bike. If you scan it with your phone, it will take you to your dashboard. 
	At each Ride42 trackday, we will have Pro racers available for one-on-one coaching & guidance, a delicious BBQ lunch and full tire service. All these are included with your Ride42 trackday and I trust you will find value in each one. <br></br>

	<h3>A little about me</h3>
	I started riding motorcycles back in 2013 on a Kawasaki Ninja 250R and in 2015, I moved up to a Yamaha R6. I accumulated many, MANY kilometers in the first few years on the R6 but quickly realized public 
	roads were not the place to be riding a bike like that! I started doing trackdays in 2016 and fell in love with the sport. However, I found the trackdays to be very impersonal; you show up, ride, go home. I wanted something more, I wanted a community 
	atmosphere where everyone feels welcome, engaged and valued. This is the experience that Ride42 strives to deliver. <br></br>
	Outside of running trackdays, I enjoy racing in our national series (CSBK) as well as our regional series (SOAR & RACE) in the Pro Supersport category. I couldn't stop myself with just road bikes! I spend quite a bit of time riding trails with my KTM 
	and am looking into competing at the Corduroy Enduro. You can follow me on Instagram <a href="https://www.instagram.com/42Seb">@42Seb</a> and view my YouTube channel <a href="https://www.youtube.com/@seb42">here.</a>

	<br></br>
	
	Now is a great time to head over to your dashboard, add your bike to your garage, and book some trackdays! Please also take a few minutes to explore our site including the rules and shop tabs. 🚀<br></br>
	<br></br>
	Welcome to the best trackday experience, Welcome to Ride42! 🔥
	
	</div>
</body>`

const updateUser =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />
		⚠️Your account details have been updated⚠️<br />
		<br />
		If you did not make any recent changes, please contact us immediately.
	</div>
</body>`

const updateUser_credits =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />
		We have added credits to your account. You can view your updated credit balance in your <a href="https://Ride42.ca/dashboard?tab=profile">rider dashboard</a>.<br />
		<br />
	</div>
</body>`

const passwordChange =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />
		⚠️Your password has been updated⚠️<br /> 
		<br />
		If you did not request this password change, please contact us immediately.
	</div>
</body>`

const passwordResetLink =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />

		<a href={link}><strong>Click here to reset your password.</strong></a><br />
		<br />

		⚠️If you did not request a password reset, please contact us immediately.⚠️
	</div>
</body>`

const registerTrackday_credit =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />

		You are now registered for the trackday on {date} using your trackday credit. ✅<br />
		<br />

		⚠️<i>Please note: If you do not attend on {date} without first cancelling your trackday through your <a href="https://Ride42.ca/dashboard">rider dashboard</a>, your credit will still be considered redeemed. With trackday credits, you can cancel up to the night before the trackday.</i><br />
		<br />

		If you already have a QR sticker on your bike and have signed a waiver this year, you can skip morning check in and go directly to bike tech 😊<br />
		<br />

		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

const registerTrackday_etransfer =
	`<body> 
	<div class="default-style">
		Hello {name}, <br />
		<br />

		You are now registered for the trackday on {date}. ✅<br />
		<br />

		Your payment of \${price} can be sent via e-transfer to pay@ride42.ca. If you registered for multiple days, you can send a single payment. Payments will be applied to your trackdays in chronological order. It may take up to 2 days for your dashboard to reflect your payment.<br />
		<br />

		If your payment is not received by {dueDate}, your pre-registration will be automatically cancelled. <br />
		<br />

		If you already have a QR sticker on your bike and have signed a waiver this year, you can skip morning check in and go directly to bike tech 😊<br />
		<br />

		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

const registerTrackday_creditcard =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />

		You are now registered for the trackday on {date}. ✅<br />
		<br />

		You can submit your credit card payment directly in your <a href="https://Ride42.ca/dashboard">rider dashboard</a>.<br />
		<br />

		If your payment is not received by {dueDate}, your pre-registration will be automatically cancelled. <br />
		<br />

		If you already have a QR sticker on your bike and have signed a waiver this year, you can skip morning check in and go directly to bike tech 😊<br />
		<br />

		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

const registerTrackday_gate =
	`<body> 
	<div class="default-style">
		Hello {name}, <br />
		<br />

		You are now gate-registered for the trackday on {date}. ✅<br />
		<br />

		Please have \${price} cash available at the gate. Payments can also be sent via e-transfer to pay@ride42.ca.<br />
		<br />

		This registration is equivalent to a gate registration and as such is NON-REFUNDABLE. Once your payment is received, your spot is reserved. <br />
		<br />

		If you already have a QR sticker on your bike and have signed a waiver this year, you can skip morning check in and go directly to bike tech 😊<br />
		<br />

		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

const unregisterTrackday =
	`<body>
	<div class="default-style">
		Hello {name}, <br />
		<br />

		We have cancelled your trackday on {date}. 🥹<br />
		<br />

		If you paid with a trackday credit, it has been added back to your account. Otherwise, you should receive a refund within 5 business days.<br />
		<br />

		We are sorry to hear you couldn't make it out this time and hope to see you again soon! 😊
	</div>
</body>`

const unregisterTrackday_admin =
	`<body>
	<div class="default-style">
		User {fname} {lname} has cancelled trackday on {date}.<br />
		<br />

		Payment Method: {paymentMethod}<br />
		Paid: {paid}<br />
		<br />
		
		⚠️Refund may be required⚠️
	</div>
</body>`

const rescheduleTrackday =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your trackday on {dateOLD} has been re-scheduled to {dateNEW}. ✅<br /> 
		<br />
		We look forward to seeing you on track soon! 🚀
	</div>
</body>`


const paymentReminder_etransfer =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your payment of \${price} for the trackday on {date} is due today.⏰<br />
		<br />
		Payments can be sent via E-Transfer to pay@ride42.ca<br />
		<br />
		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

const paymentReminder_creditcard =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your payment of \${price} for the trackday on {date} is due today.⏰<br />
		<br />
		You can submit your credit card payment directly in your <a href="https://Ride42.ca/dashboard">rider dashboard</a>.<br />
		<br />
		We look forward to seeing you on track soon! 🚀
	</div>
</body>`


const notifyPaid =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your payment for the {date} trackday has been processed. ✅<br />
		<br />
		We look forward to seeing you on track soon! 🚀
	</div>
</body>`


const createTireOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		We have created your tire order. You can view its status in your <a href="https://Ride42.ca/dashboard?tab=orders">rider dashboard</a>✅<br />
		Please note that your order is not reserved in inventory until your payment of \${balanceDue} is received. Payments can be sent via E-Transfer to sales@ride42.ca<br />
		<br />
		Thank you for your order,
	</div>
</body>`

const createGearOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		We have created your gear order. You can view its status in your <a href="https://Ride42.ca/dashboard?tab=orders">rider dashboard</a>✅<br />
		<br />
		Your balance of \${balanceDue} can be sent via E-Transfer to sales@ride42.ca<br />
		<br />
		Thank you for your order,
	</div>
</body>`

const createGearOrder_suit =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		We have created your PLUS Suit order. You can view its status in your <a href="https://Ride42.ca/dashboard?tab=orders">rider dashboard</a>✅<br />
		<br />
		Your balance of \${balanceDue} can be sent via E-Transfer to sales@ride42.ca<br />
		<br />
		We are now ready to get started on your suit. There are 2 components:
		<ol>
			<li>Sizing: You can either come by my place in Kitchener and I can take your measurements OR you can do your own measurements at home. <a href="https://files.ride42.ca/_Measurements.pdf">Measurement Guide</a></li>
			<li>Design: You can either build your own suit design, pick something similar to previous designs or I can help you design your suit when you come by for measurements. The links for design are available <a href="https://ride42.ca/shop/gear">here</a></li>
		</ol>
		Please let me know how you would like to proceed and if you have any questions,
	</div>
</body>`

const deleteTireOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		We have cancelled your tire order. Need to place a new order? You can do so <a href="https://Ride42.ca/shop/tires">in our tire shop.</a>🏪<br />
		<br />
		If you have any questions, please reach out anytime 😊
	</div>
</body>`

const deleteGearOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		We have cancelled your gear order. Need to place a new order? You can do so <a href="https://Ride42.ca/shop/gear">in our gear shop.</a>🏪<br />
		<br />
		If you have any questions, please reach out anytime 😊
	</div>
</body>`

const paidTireOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your payment has been received for the tire order placed on {orderDate}. ✅<br />
		<br />
		Your tires will be available {deliveryDate}.<br />
		<br />
		Thank you for your business and I hope you enjoy your Pirelli tires! 😎 
	</div>
</body>`

const paidGearOrder =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your payment has been received for the gear order placed on {orderDate}. ✅<br />
		<br />
		Thank you for your business and I hope you enjoy your new gear! 😎 
	</div>
</body>`

const notifyMassEmail =
	`<body>
	<div class="default-style">
		<h1> MASS EMAIL HAS BEEN SCHEDULED </h1>
	</div>
</body>`

const waiverReject =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		Your waiver submission has been rejected. This is most likely due to an incomplete signature; please make sure to sign in the box provided.<br />
		<br />
		You can resubmit your waiver <a href="https://Ride42.ca/dashboard?redirect=waiver">here.</a><br />
		<br />
		Should you have any questions, please reach out anytime 😊
	</div>
</body>`

const registrationsOpen =
	`<body>
	<div class="default-style">
		Hello {name}, <br /> <br />
		You've requested we let you know when trackday registrations are open; that time has come! 🎉<br />
		<br />
		You can register for our upcoming trackdays <a href="https://Ride42.ca/dashboard">here.</a><br />
		<br />
		We look forward to seeing you on track soon! 🚀
	</div>
</body>`

module.exports = {
	welcomeUser,
	updateUser,
	updateUser_credits,
	passwordChange,
	passwordResetLink,
	registerTrackday_credit,
	registerTrackday_etransfer,
	registerTrackday_creditcard,
	registerTrackday_gate,
	unregisterTrackday,
	unregisterTrackday_admin,
	rescheduleTrackday,
	paymentReminder_etransfer,
	paymentReminder_creditcard,
	notifyPaid,
	createTireOrder,
	createGearOrder,
	createGearOrder_suit,
	deleteTireOrder,
	deleteGearOrder,
	paidTireOrder,
	paidGearOrder,
	notifyMassEmail,
	waiverReject,
	registrationsOpen
};