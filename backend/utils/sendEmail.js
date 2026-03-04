import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
    // Create a test account if you don't have real SMTP credentials
    // For production, use real SMTP credentials (e.g., SendGrid, Mailgun, Amazon SES)
    let testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: testAccount.user, // generated ethereal user
            pass: testAccount.pass, // generated ethereal password
        },
    });

    const message = {
        from: '"Let\'s Decor" <noreply@letsdecor.in>',
        to: options.email,
        subject: options.subject,
        html: options.html,
    };

    const info = await transporter.sendMail(message);

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

export default sendEmail;
