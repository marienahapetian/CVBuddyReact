import { forwardRef } from "react";
import "./cv.css";

const CV = forwardRef((props, ref) => {
	return (
		<div ref={ref} id="cv">
			<header className="header">
				<h1>Your Name</h1>
				<h2>Job Title</h2>
			</header>

			<section>
				<h3>Profile</h3>
				<p>Short professional summary goes here.</p>
			</section>

			<section>
				<h3>Experience</h3>
				<p>Senior Developer – Company</p>
			</section>
		</div>
	);
});

export default CV;
