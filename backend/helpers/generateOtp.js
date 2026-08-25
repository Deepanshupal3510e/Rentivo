export const generateOtp = (digit = 4, minutes = 5) => {
  try {
    if (!digit) {
      throw new Error("OTP length is required");
    }

    if (digit < 4 || digit > 10) {
      throw new Error("OTP length must be between 4 and 10 digits");
    }

    const otp = Math.floor(
      Math.random() * (10 ** digit - 10 ** (digit - 1)) +
      10 ** (digit - 1)
    ).toString();

    const expiredAt = new Date(
      Date.now() + minutes * 60 * 1000
    );

    return {
      error: false,
      success: true,
      message: "OTP generated",
      otp,
      expiredAt,
    };
  } catch (error) {
    return {
      error: true,
      success: false,
      message: error?.message || "Unable to create OTP",
    };
  }
};