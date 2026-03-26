const escpos = require('escpos');
escpos.SerialPort = require('escpos-serialport');

const device = new escpos.SerialPort('/dev/ttyS2', {
  baudRate: 115200,
  autoOpen: false
});

const printer = new escpos.Printer(device);

device.open((error) => {
  if (error) {
    console.error('Error abriendo puerto:', error);
    return;
  }

  console.log('Puerto abierto correctamente');

  printer
    .encode('GB18030')
    .align('ct')
    .style('b')
    .size(1, 1)
    .text('*** TEST PRINT ***')
    .text('Hola mundo')
    .barcode('123456789012', 'EAN13', {
      height: 80,
      width: 2,
      position: 'below'
    })
    .cut()
    .close();
});