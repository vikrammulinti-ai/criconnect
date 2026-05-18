import QRCode from 'qrcode';

export const generateQRDataUrl = async (payload) => {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return QRCode.toDataURL(text, { margin: 2, width: 256 });
};

export default generateQRDataUrl;
