'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from '@app/ui';
import { AuthWrapper } from '@/components/auth-wrapper';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@app/utils/auth';
import {
  BookOpen,
  CheckCircle,
  Clock,
  FileText,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import type React from 'react';
import { useState } from 'react';

function SupportContent() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'faq' | 'contact' | 'resources'>(
    'faq',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    subject: '',
    category: '',
    priority: 'medium',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (!user) return null;

  const faqData = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How do I apply for a loan?',
          a: 'To apply for a loan, click on "Apply for Loan" in your dashboard. You\'ll be guided through a step-by-step process to provide all necessary information including business details, financial information, and required documents.',
        },
        {
          q: 'What documents do I need for my loan application?',
          a: 'Required documents vary based on loan amount. For loans under $2.5M (Compeer workflow): business bank statements (3 months), tax returns (1 year), equipment quote or property information. For loans $2.5M+ (FarmerMac workflow): financial statements (3 years), tax returns (2 years), business plan, property appraisal, environmental assessment.',
        },
        {
          q: 'How long does the approval process take?',
          a: 'Approval times depend on your loan type. Compeer workflow (under $2.5M) typically takes 2-5 business days with automated processing. FarmerMac workflow ($2.5M+) takes 5-10 business days due to manual verification and enhanced documentation requirements.',
        },
      ],
    },
    {
      category: 'Account Management',
      questions: [
        {
          q: 'How do I reset my password?',
          a: 'Click "Forgot your password?" on the login page, enter your email address, and we\'ll send you a secure reset link. Follow the instructions in the email to create a new password.',
        },
        {
          q: 'How do I update my profile information?',
          a: "Go to Profile Settings from your dashboard. You can update your personal information, contact details, and business information. Don't forget to save your changes.",
        },
        {
          q: 'Can I have multiple co-applicants on my loan?',
          a: 'Yes, you can add up to 4 co-applicants to your loan application. Each co-applicant will need to provide their information and ownership percentage during the application process.',
        },
      ],
    },
    {
      category: 'Loan Terms & Processes',
      questions: [
        {
          q: "What's the difference between Compeer and FarmerMac workflows?",
          a: 'The workflow is determined by your loan amount. Loans under $2.5M use the Compeer workflow with streamlined processing and simplified documentation. Loans $2.5M or higher use the FarmerMac workflow with comprehensive documentation and manual underwriting for enhanced loan terms.',
        },
        {
          q: 'What interest rates can I expect?',
          a: "Interest rates vary based on loan amount, term, property type, and your financial profile. Rates are competitive with market standards. You'll receive detailed rate information during the application process.",
        },
        {
          q: 'Can I save my application as a draft?',
          a: 'Yes, your application progress is automatically saved as you complete each step. You can return to continue your application at any time from your dashboard.',
        },
      ],
    },
    {
      category: 'Technical Support',
      questions: [
        {
          q: "I'm having trouble uploading documents. What should I do?",
          a: 'Ensure your documents are in supported formats (PDF, DOC, DOCX, JPG, PNG) and under 10MB each. Try refreshing the page or using a different browser. If issues persist, contact our technical support team.',
        },
        {
          q: "The application isn't saving my progress. What's wrong?",
          a: "This usually indicates a connection issue. Check your internet connection and try again. If you're using a company network, there may be firewall restrictions. Contact IT support or try from a different network.",
        },
        {
          q: 'How do I download my loan documents?',
          a: 'Once your loan is approved, you can download all final documents from your loan status page. Click "Download Documents" to get a ZIP file with all relevant paperwork.',
        },
      ],
    },
  ];

  const filteredFAQs = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          searchQuery === '' ||
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement actual support ticket submission
      console.log('Support ticket:', {
        user: user.email,
        ...contactForm,
        timestamp: new Date().toISOString(),
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitSuccess(true);
      setContactForm({
        subject: '',
        category: '',
        priority: 'medium',
        message: '',
      });

      // Reset success state after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to submit support ticket:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout user={user} onLogout={logout}>
      <div className="space-y-6 max-w-6xl">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Help & Support
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Get help with your loan application and account management
          </p>
        </div>

        {/* Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveTab('faq')}
          >
            <CardContent className="flex items-center space-x-3 p-4">
              <BookOpen
                className={`w-8 h-8 ${activeTab === 'faq' ? 'text-blue-600' : 'text-gray-400'}`}
              />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  FAQ
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Find quick answers
                </p>
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveTab('contact')}
          >
            <CardContent className="flex items-center space-x-3 p-4">
              <MessageCircle
                className={`w-8 h-8 ${activeTab === 'contact' ? 'text-blue-600' : 'text-gray-400'}`}
              />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Contact Us
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Get personalized help
                </p>
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveTab('resources')}
          >
            <CardContent className="flex items-center space-x-3 p-4">
              <FileText
                className={`w-8 h-8 ${activeTab === 'resources' ? 'text-blue-600' : 'text-gray-400'}`}
              />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Resources
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Guides and tutorials
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        {activeTab === 'faq' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Frequently Asked Questions
                </CardTitle>
                <CardDescription>
                  Search through common questions and answers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="space-y-6">
                  {filteredFAQs.map((category, categoryIndex) => (
                    <div key={`category-${category.category}-${categoryIndex}`}>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        {category.category}
                      </h3>
                      <Accordion type="single" collapsible className="w-full">
                        {category.questions.map((item, index) => (
                          <AccordionItem
                            key={`question-${categoryIndex}-${index}-${item.q.slice(0, 20)}`}
                            value={`${categoryIndex}-${index}`}
                          >
                            <AccordionTrigger>{item.q}</AccordionTrigger>
                            <AccordionContent>{item.a}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>

                {filteredFAQs.length === 0 && searchQuery && (
                  <div className="text-center py-8">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No results found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Try different keywords or contact support for help
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Contact Section */}
        {activeTab === 'contact' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Contact Form
                </CardTitle>
                <CardDescription>
                  Send us a message and we'll get back to you soon
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitSuccess ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      We'll respond within 24 hours
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="Brief description of your issue"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm((prev) => ({
                            ...prev,
                            subject: e.target.value,
                          }))
                        }
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={contactForm.category}
                          onValueChange={(value) =>
                            setContactForm((prev) => ({
                              ...prev,
                              category: value,
                            }))
                          }
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="application">
                              Loan Application
                            </SelectItem>
                            <SelectItem value="account">
                              Account Issues
                            </SelectItem>
                            <SelectItem value="technical">
                              Technical Support
                            </SelectItem>
                            <SelectItem value="documents">
                              Document Upload
                            </SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="priority">Priority</Label>
                        <Select
                          value={contactForm.priority}
                          onValueChange={(value) =>
                            setContactForm((prev) => ({
                              ...prev,
                              priority: value,
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Describe your issue in detail..."
                        rows={6}
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Other Ways to Reach Us</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Phone Support</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        1-800-NAF-LOAN
                      </p>
                      <p className="text-xs text-gray-500">
                        Mon-Fri 8AM-6PM CT
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Email Support</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        support@nationalag.finance
                      </p>
                      <p className="text-xs text-gray-500">
                        Response within 24 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Monday - Friday
                      </p>
                      <p className="text-xs text-gray-500">
                        8:00 AM - 6:00 PM CT
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <a href="/loan-apply">
                      <FileText className="w-4 h-4 mr-2" />
                      Start New Application
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <a href="/loans">
                      <BookOpen className="w-4 h-4 mr-2" />
                      View My Applications
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <a href="/profile">
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Update Profile
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Resources Section */}
        {activeTab === 'resources' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Getting Started Guide</CardTitle>
                <CardDescription>
                  Complete walkthrough for new users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Learn how to create your account, complete your profile, and
                  submit your first loan application.
                </p>
                <Button variant="outline" className="w-full">
                  View Guide
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Document Checklist</CardTitle>
                <CardDescription>
                  Required documents by loan type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Comprehensive list of documents needed for Compeer and
                  FarmerMac loan workflows.
                </p>
                <Button variant="outline" className="w-full">
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Application Tutorial</CardTitle>
                <CardDescription>Step-by-step video guide</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Watch our 10-minute video tutorial on completing your loan
                  application successfully.
                </p>
                <Button variant="outline" className="w-full">
                  Watch Video
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Loan Calculator</CardTitle>
                <CardDescription>Estimate your payments</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Use our interactive calculator to estimate monthly payments
                  and total loan costs.
                </p>
                <Button variant="outline" className="w-full">
                  Open Calculator
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rate Information</CardTitle>
                <CardDescription>Current rates and terms</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  View current interest rates, terms, and qualification
                  requirements for different loan types.
                </p>
                <Button variant="outline" className="w-full">
                  View Rates
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Documentation</CardTitle>
                <CardDescription>For agent integrations</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Technical documentation for agents looking to integrate with
                  our platform.
                </p>
                <Button variant="outline" className="w-full">
                  View Docs
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default function SupportPage() {
  const { user, loading } = useAuth();

  return (
    <AuthWrapper user={user} loading={loading}>
      <SupportContent />
    </AuthWrapper>
  );
}
