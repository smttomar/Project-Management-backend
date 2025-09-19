import Mailgen from "mailgen"
import nodemailer from "nodemailer"

const sendEmail = async (option) => {
    const mailGenerator = new Mailgen(
        {
            theme: "default",
            product: {
                name: "Task Manager",
                link: "https://taskmanagelink.com"
            }
        }
    )

    const emailTextual = mailGenerator.generatePlaintext(option.mailgenContent)
    const emailHtml = mailGenerator.generate(option.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: "mail.taskmanager@example.com",
        to: option.email,
        subject: option.subject,
        text: emailTextual,
        html: emailHtml
    }

    try {
        await transporter.sendMail(mail)
    } catch (error) {
        console.error("Email service failed silently. Make sure that you provided your MAILTRAP credentials in the .env file")
        console.error("Error", error)
    }
}

const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to our Application.",
            action:{
                instructions: "for verification you should click on the 'Verify Email Address' button",
                button: {
                    color: "#12c47fff",
                    text: "Verify Email Address",
                    link: verificationUrl
                },
            },
            outro: "Need help, or have questions? Just reply to this Email"
        }
    }
};

const forgetPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username,
            intro: "Request generated for reseting password",
            action:{
                instructions: "for reset your password you should click on the 'Reset Password' button",
                button: {
                    color: "#1e12c4ff",
                    text: "Reset Password",
                    link: passwordResetUrl
                },
            },
            outro: "Need help, or have questions? Just reply to this Email"
        }
    }
};

export {
    emailVerificationMailgenContent,
    forgetPasswordMailgenContent,
    sendEmail
}