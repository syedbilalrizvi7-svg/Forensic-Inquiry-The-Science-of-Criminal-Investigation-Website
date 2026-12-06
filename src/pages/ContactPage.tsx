import React, {useState} from 'react';
import {Check, ExternalLink, Mail, Send} from 'lucide-react';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {COURSE_META} from '../data/courseData';
import {CLASSROOM_INVITE_URL, CLASSROOM_JOIN_CODE} from '../services/googleClassroom';

export function ContactPage() {
  const {addContactSubmission, contactSubmissions} = useCourseEnvironment();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Course & Module Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addContactSubmission({
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF9F5]">
      <section className="border-b border-[#14243C]/10 bg-[#14243C] text-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#D5B46C]">Contact Us</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl max-w-3xl">
            Course Support & Contact Information
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF9F5]/80 sm:text-base">
            Reach out regarding module resources, Google Classroom access, or EDUC-240 course
            inquiries. Direct contact fields below can be updated by the course team as needed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-[#14243C]/12 bg-white p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#B99345]">Inquiry Form</p>
                <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                  Send a Message
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#14243C] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-md border border-[#14243C]/20 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#14243C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#14243C] mb-1.5">
                    Academic Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="w-full rounded-md border border-[#14243C]/20 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#14243C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#14243C] mb-1.5">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-md border border-[#14243C]/20 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#14243C]"
                >
                  <option>Course & Module Question</option>
                  <option>Google Classroom Access</option>
                  <option>Reading & Audio Accessibility</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#14243C] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full rounded-md border border-[#14243C]/20 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#14243C]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[#14243C] px-6 py-3 text-xs font-semibold text-[#FAF9F5] hover:bg-[#1D3354] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5 text-[#D5B46C]" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-md border border-emerald-800/20 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>
                    Message recorded ({contactSubmissions[0]?.id}). Thank you for reaching out.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Course Team & Editable Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-[#14243C]/12 bg-white p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#14243C] text-[#D5B46C]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#14243C]">
                    Course Contact Details
                  </h2>
                  <p className="text-xs text-[#14243C]/65">{COURSE_META.courseCode}</p>
                </div>
              </div>

              <dl className="divide-y divide-[#14243C]/10 text-xs">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#14243C]/65">Course Authors</dt>
                  <dd className="font-medium text-[#14243C] text-right">
                    Amna Naeem & Syed Bilal Hussain Rizvi
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#14243C]/65">Instructor</dt>
                  <dd className="font-medium text-[#14243C] text-right">
                    {COURSE_META.submittedTo}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#14243C]/65">Direct Email</dt>
                  <dd className="font-medium text-[#14243C]/65 text-right italic">
                    To be updated
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#14243C]/65">Office Hours</dt>
                  <dd className="font-medium text-[#14243C]/65 text-right italic">
                    To be updated
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#14243C]/65">Google Classroom</dt>
                  <dd className="text-right">
                    <a
                      href={CLASSROOM_INVITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-medium text-[#14243C] underline hover:text-[#29456E]"
                    >
                      <span>Join ({CLASSROOM_JOIN_CODE})</span>
                      <ExternalLink className="h-3 w-3 text-[#B99345]" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
