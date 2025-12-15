service DemoService @(path: 'DemoService') {
  action generatePDF(invoiceID : Integer) returns LargeBinary;
}