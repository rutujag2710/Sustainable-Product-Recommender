import { motion } from 'framer-motion'
import { ContactForm } from '@/components/forms'
import { Card } from '@/components/ui/card'
import { ContactFormData } from '@/types'
import { useToast } from '@/context/ToastContext'
import { useFormSubmission } from '@/hooks'
import { Mail, MessageCircle, Clock, MapPin } from 'lucide-react'

export function ContactPage() {
  const { showToast } = useToast()
  const { isSubmitting, isSuccess, error, submit, reset } = useFormSubmission()

  const handleFormSubmit = async (data: ContactFormData) => {
    try {
      await submit(async () => {
        // Simulate API call with delay
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Simulate form submission
        console.log('Contact form submitted:', data)
        
        // In a real app, this would be an API call
        return { success: true, message: 'Message sent successfully' }
      })
      
      showToast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you within 24 hours.",
        variant: "success",
        duration: 5000
      })
    } catch (err) {
      showToast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "error",
        duration: 5000
      })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email",
      details: "hello@sustainableproducts.com"
    },
    {
      icon: Clock,
      title: "Response Time",
      description: "We typically respond within",
      details: "24 hours"
    },
    {
      icon: MessageCircle,
      title: "Support",
      description: "Questions about products or sustainability",
      details: "We're here to help"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <motion.div 
        className="container mx-auto px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center max-w-3xl mx-auto mb-16" variants={itemVariants}>
          <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
            Get in <span className="text-primary-600">Touch</span>
          </h1>
          <p className="text-xl text-neutral-600 leading-relaxed">
            Have questions about sustainable products? Want to suggest a brand or provide feedback? 
            We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Send us a Message
              </h2>
              <ContactForm 
                onSubmit={handleFormSubmit} 
                isSubmitting={isSubmitting}
                error={error}
              />
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Contact Information
            </h2>
            
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                variants={itemVariants}
              >
                <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full">
                        <info.icon className="w-6 h-6 text-primary-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                        {info.title}
                      </h3>
                      <p className="text-neutral-600 mb-2">
                        {info.description}
                      </p>
                      <p className="text-primary-600 font-medium">
                        {info.details}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Additional Information */}
            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-primary-600 text-white border-0 shadow-lg">
                <h3 className="text-lg font-semibold mb-3">
                  Why Contact Us?
                </h3>
                <ul className="space-y-2 text-primary-100">
                  <li>• Product recommendations and questions</li>
                  <li>• Sustainability information and tips</li>
                  <li>• Brand partnership inquiries</li>
                  <li>• Feedback and suggestions</li>
                  <li>• Technical support</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div variants={itemVariants} className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  How do you verify product sustainability?
                </h3>
                <p className="text-neutral-600 text-sm">
                  We research each product's environmental impact, certifications, 
                  and manufacturing processes to provide accurate sustainability scores.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  Can I suggest products to add?
                </h3>
                <p className="text-neutral-600 text-sm">
                  Absolutely! We welcome product suggestions and will evaluate 
                  them based on our sustainability criteria.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  Do you sell products directly?
                </h3>
                <p className="text-neutral-600 text-sm">
                  We're a recommendation platform that connects you with sustainable 
                  brands and retailers. We don't sell products directly.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  How often is product information updated?
                </h3>
                <p className="text-neutral-600 text-sm">
                  We regularly review and update product information to ensure 
                  accuracy and include new sustainable options.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}