'use client';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@app/ui';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Terms of Service
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Last updated: January 1, 2024
              </p>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Agreement Overview</CardTitle>
            <CardDescription>
              By using National Agricultural Finance's platform, you agree to
              these terms
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-gray dark:prose-invert max-w-none">
            <p>
              Welcome to National Agricultural Finance (NAF). These Terms of
              Service ("Terms") govern your use of our website, platform, and
              services. By accessing or using our services, you agree to be
              bound by these Terms.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>1. Service Description</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                National Agricultural Finance provides an online platform
                connecting agricultural borrowers with lending institutions. Our
                services include:
              </p>
              <ul>
                <li>Loan application processing and management</li>
                <li>Document upload and verification services</li>
                <li>Communication tools between borrowers and lenders</li>
                <li>Financial analysis and reporting tools</li>
                <li>Agent referral and commission services</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Eligibility and Account Requirements</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>To use our services, you must:</p>
              <ul>
                <li>
                  Be at least 18 years old and legally capable of entering
                  contracts
                </li>
                <li>
                  Provide accurate, current, and complete information during
                  registration
                </li>
                <li>Maintain the security of your account credentials</li>
                <li>
                  Be engaged in legitimate agricultural or related business
                  activities
                </li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
              <p>
                We reserve the right to refuse service, terminate accounts, or
                cancel applications at our sole discretion.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. User Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <h4>Information Accuracy</h4>
              <p>
                You are responsible for providing truthful, accurate, and
                complete information in all loan applications and
                communications. Misrepresentation may result in application
                denial and account termination.
              </p>

              <h4>Document Security</h4>
              <p>
                You must ensure all uploaded documents are legitimate and you
                have the right to share them. NAF is not responsible for
                unauthorized document disclosure by third parties.
              </p>

              <h4>Prohibited Activities</h4>
              <p>You may not:</p>
              <ul>
                <li>Use the platform for fraudulent or illegal activities</li>
                <li>Attempt to circumvent security measures</li>
                <li>Share account credentials with others</li>
                <li>Submit multiple applications for the same loan request</li>
                <li>Harass or abuse other users or NAF staff</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Your privacy is important to us. Our Privacy Policy,
                incorporated by reference, explains how we collect, use, and
                protect your information. By using our services, you consent to
                our data practices as described in the Privacy Policy.
              </p>
              <p>
                Financial information you provide may be shared with partner
                lenders for evaluation purposes. We implement industry-standard
                security measures to protect your data.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Loan Application Process</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <h4>Application Submission</h4>
              <p>
                Submitting an application does not guarantee loan approval. All
                applications are subject to lender review and underwriting
                processes.
              </p>

              <h4>Processing Times</h4>
              <p>
                Processing times vary based on loan amount, complexity, and
                lender requirements. Estimated timeframes are provided for
                reference only.
              </p>

              <h4>Fees and Costs</h4>
              <p>
                NAF may charge application fees, origination fees, or other
                costs as disclosed during the application process. All fees will
                be clearly stated before collection.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Agent Services</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Licensed agents may refer borrowers through our platform. Agent
                compensation is based on successful loan closings and is subject
                to separate agent agreements.
              </p>
              <p>
                Agents must maintain appropriate licenses and comply with all
                applicable regulations in their jurisdiction.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                The NAF platform, including all content, features, and
                functionality, is owned by National Agricultural Finance and
                protected by copyright, trademark, and other intellectual
                property laws.
              </p>
              <p>
                You may not copy, modify, distribute, or create derivative works
                based on our platform without express written permission.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Disclaimers and Limitations</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <h4>Service Availability</h4>
              <p>
                We strive to maintain continuous service availability but cannot
                guarantee uninterrupted access. Scheduled maintenance and
                technical issues may temporarily affect service.
              </p>

              <h4>Third-Party Services</h4>
              <p>
                Our platform may integrate with third-party services. We are not
                responsible for the availability, accuracy, or security of
                third-party services.
              </p>

              <h4>Limitation of Liability</h4>
              <p>
                NAF's liability is limited to the maximum extent permitted by
                law. We are not liable for indirect, consequential, or punitive
                damages arising from your use of our services.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Termination</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Either party may terminate this agreement at any time. Upon
                termination:
              </p>
              <ul>
                <li>Your access to the platform will cease</li>
                <li>Pending applications may be canceled</li>
                <li>
                  Certain provisions will survive termination (privacy,
                  intellectual property, etc.)
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. Governing Law and Disputes</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                These Terms are governed by the laws of the State of Iowa,
                without regard to conflict of law principles. Any disputes will
                be resolved through binding arbitration in Iowa.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                We may update these Terms periodically. Material changes will be
                communicated through our platform or via email. Continued use
                after changes constitutes acceptance of the updated Terms.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                For questions about these Terms of Service, please contact us:
              </p>
              <ul>
                <li>Email: legal@nationalag.finance</li>
                <li>Phone: 1-800-NAF-LOAN</li>
                <li>
                  Mail: National Agricultural Finance, Legal Department,
                  [Address]
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            By using National Agricultural Finance's services, you acknowledge
            that you have read, understood, and agree to be bound by these Terms
            of Service.
          </p>
          <Button asChild>
            <Link href="/dashboard">Return to Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
