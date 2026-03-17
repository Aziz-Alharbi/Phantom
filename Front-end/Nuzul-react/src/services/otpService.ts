import api from "../api/client";

const otpService = {

  send: (email: string) =>
    api.post("/otp/send", null, {
      params: { email }
    }),

  verify: (email: string, otp: string) =>
    api.post("/otp/verify", null, {
      params: { email, otp }
    })

};

export default otpService;