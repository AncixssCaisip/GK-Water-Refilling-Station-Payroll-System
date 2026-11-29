import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'kennethcaisip17@gmail.com',
    pass: 'ebnkgsrowpfwolas',
  },
  tls: { rejectUnauthorized: false },
})

try {
  await transporter.verify()
  console.log('✅ Gmail connection: OK')

  await transporter.sendMail({
    from: '"GK Water Refilling" <kennethcaisip17@gmail.com>',
    to: 'kennethcaisip17@gmail.com',
    subject: 'Test OTP',
    text: 'Your test OTP is: 123456',
  })
  console.log('✅ Test email sent! Check your inbox.')
} catch (e) {
  console.error('❌ Email error:', e.message)
  console.error('Full error:', JSON.stringify(e, null, 2))
}

process.exit(0)
