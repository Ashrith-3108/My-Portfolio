"use server"

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  const serviceId = process.env.EMAILJS_SERVICE_ID
  const templateId = process.env.EMAILJS_TEMPLATE_ID
  const publicKey = process.env.EMAILJS_PUBLIC_KEY
  const privateKey = process.env.EMAILJS_PRIVATE_KEY

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    console.error("EmailJS environment variables not set")
    return { success: false, message: "Email configuration error" }
  }

  try {
    const emailData = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: {
        from_name: name,
        from_email: email,
        message: message,
      },
    }

    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emailData),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("Error sending email:", error)
      return { success: false, message: "Failed to send email. Please try again." }
    }

    return { success: true, message: "Email sent successfully!" }
  } catch (err) {
    console.error("Unexpected error:", err)
    return { success: false, message: "An unexpected error occurred." }
  }
}
