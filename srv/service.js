const { generate } = require('@pdfme/generator');
const { text, image, table } = require('@pdfme/schemas'); // 🔥 IMPORTANT
const fs = require('fs');
const path = require('path');
const generateChart = require('./chart/echart');

function getBase64Image(filePath) {
  const file = fs.readFileSync(filePath);
  return `data:image/png;base64,${file.toString('base64')}`;
}

module.exports = srv => {

  srv.on('generatePDF', async (req) => {
    try {
      const { invoiceID } = req.data;

      const template = JSON.parse(
        fs.readFileSync(path.join(__dirname, 'pdf', 'template.json'), 'utf8')
      );

      const today = new Date();

      const formattedDate = today.toLocaleDateString("en-GB");

      const logoBase64 = getBase64Image(
        path.join(__dirname, 'assets', 'logo_org.png')
      );

      const chartImage = generateChart(); // Base64 PNG

      const tableData = JSON.stringify([
        ["Consulting Services", "2", "Rs. 5,000"],
        ["Development Work", "1", "Rs. 3,500"],
        ["Internal", "5", "Rs. 6,500"]
      ]);

      const rows = [];

      var stot = "15,000";

      const result = await generate({
        template,
        inputs: [{
          logo: logoBase64,
          title: 'Invoice',
          invoiceID: 'Invoice No: INV-' + String(invoiceID),
          invoiceDate: 'Date : ' + formattedDate,
          billToTitle: "Bill To",
          billToDetails: "Praveen Kumar\n12 Anna Nagar\nErode - 638001",
          shipToTitle: "Ship To",
          shipToDetails: "Praveen Kumar\nWarehouse 3\nErode - 638009",
          mytable: tableData,
          subtot: "Subtotal : Rs." +  stot,
          gst: "GST (18%) : Rs. 2,700",
          total: "Total : 17,700",
          method: "Payment Method",
          methodname: "Bank Transfer",
          footer: "This is a system  generated invoice."
        }],
        plugins: { text, image, table }   // 🔥 THIS LINE FIXES ERROR
      });

      const buffer = Buffer.from(result);

      return {
        value: buffer.toString('base64'),
        '@odata.mediaContentType': 'application/pdf'
      };

    } catch (err) {
      console.error('PDF ERROR >>>', err);
      req.error(500, err.message);
    }
  });

};
