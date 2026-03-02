const config = require("../config");
const { sendMail } = require("./sendMail");

module.exports = {

   sendEmailVerificationOtp: async (recipient, token = '', name = '', templateSlug="", userId = '', type, invited = '') => {
        try {
            if (!recipient ) {
                console.error("Missing required fields: recipient or templateSlug.");
                return;
            }

            // const emailTemplate = findTemplate(templateSlug);

            // if (!emailTemplate) {
            //     console.warn(`Email template not found for slug: ${templateSlug}`);
            //     return;
            // }

            // Create verification link with userId if available
            let verificationLink = `${config.env.userURL}/otp-verification?Code=${token}`;
            if (userId) {
                verificationLink += `&userId=${userId}`;
            }
            if (type) {
                verificationLink += `&type=${type}`;
            }
            // if (invited) {
            //     verificationLink += `&invited=true`
            // }

            // console.log("verifcationlink", verificationLink)

            // const variables = {
            //     '{{subject}}': emailTemplate.subject || '',
            //     '{{logo}}': `${config.env.backendURL}/images/new-challenger-logo.png`,
            //     '{{bullImg}}': `${config.env.backendURL}/images/bullseye.png`,
            //     '{{project}}': config.env.projectName || '',
            //     '{{name}}': name || 'Dear User,',
            //     '{{otp}}': token || '',
            //     '{{year}}': new Date().getFullYear(),
            //     '{{email}}': recipient,
            //     '{{link}}': verificationLink,
            //     '{{coFounder}}': config.env.co_founder || '',
            //     '{{frontendURL}}': config.env.frontendURL || '',
            // };

            // const subject = replaceVariablesInTemplate(emailTemplate.subject, variables);
            // const html = replaceVariablesInTemplate(emailTemplate.html, variables);

            await sendMail(recipient, html="", subject="OTP Verification");
            console.log(`Email sent to ${recipient} using template: ${templateSlug}`);
        } catch (error) {
            console.error(`Failed to send email to ${recipient}: ${error.message}`);
        }
    },
}