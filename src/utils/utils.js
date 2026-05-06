export function generateOTP(){ 
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export function generateHtml(otp){
    return `
    <HTMlDoctype html>
    <html>
    <head>
        <title>OTP Verification</title>
    </head>
    <body>
        <h1>Your OTP is ${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
    </body>
    </html>
    `
}