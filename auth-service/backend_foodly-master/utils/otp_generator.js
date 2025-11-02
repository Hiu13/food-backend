
function generateOtp(){
    try {
        const otp = Math.floor(100000 + Math.random() * 900000);
        if (!otp || isNaN(otp)) {
            throw new Error('Invalid OTP generated');
        }
        return otp.toString().substring(0, 6);
    } catch (error) {
        console.error('Error generating OTP:', error.message);
        // Fallback OTP
        return '123456';
    }
}

module.exports = generateOtp;
