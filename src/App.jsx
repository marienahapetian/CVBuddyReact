import { useRef } from "react";
import html2pdf from "html2pdf.js";
import CV from "./CV";

function App() {
	const cvRef = useRef();

	const downloadPdf = () => {
		const options = {
			margin: 0,
			filename: "My_CV.pdf",
			image: { type: "jpeg", quality: 1 },
			html2canvas: { scale: 3 },
			jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
		};

		html2pdf().set(options).from(cvRef.current).save();
	};

	return (
		<>
			<button onClick={downloadPdf} style={{ marginBottom: "1rem" }}>
				Download PDF
			</button>

			<CV ref={cvRef} />
		</>
	);
}

export default App;
