import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ExportPDF = () => {
  const handleDownloadPDF = () => {
    const input = document.getElementById("pdf-content");

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Expense_Report.pdf");
    });
  };

  return (
    <button
      onClick={handleDownloadPDF}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4 ml-2"
    >
       Export PDF
    </button>
  );
};

export default ExportPDF;
