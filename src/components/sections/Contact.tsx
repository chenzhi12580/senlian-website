import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { submitConsultation } from '../../services/contactService';
import { identityOptions, directionOptions } from '../../config/services';
import type { ConsultFormData } from '../../types';

const initialFormData: ConsultFormData = {
  name: '',
  phone: '',
  identityType: '',
  direction: '',
  description: '',
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ConsultFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field: keyof ConsultFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.identityType || !formData.direction) return;

    setIsSubmitting(true);
    try {
      const result = await submitConsultation(formData);
      if (result.success) {
        setIsSuccess(true);
        setFormData(initialFormData);
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValid = formData.name && formData.phone && formData.identityType && formData.direction;

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-sen-cool-50 to-white">
      <div className="section-container">
        <SectionHeader
          badge="联系我们"
          title="无论是学习AI，还是让AI进入业务流程，都可以从一次沟通开始"
          subtitle="填写以下信息，我们将在 24 小时内与您联系"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
              >
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-green-800 mb-2">提交成功！</h3>
                <p className="text-sm text-green-600">我们将尽快与您联系，请保持电话畅通。</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-sen-cool-200/60 p-8 shadow-sm"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* 姓名 */}
                  <div>
                    <label className="block text-sm font-medium text-sen-cool-700 mb-2">
                      姓名 <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="请输入您的姓名"
                      className="w-full bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-700 placeholder:text-sen-cool-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 focus:border-sen-primary-300 transition-all"
                    />
                  </div>

                  {/* 手机号 */}
                  <div>
                    <label className="block text-sm font-medium text-sen-cool-700 mb-2">
                      手机号 <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="请输入您的手机号"
                      className="w-full bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-700 placeholder:text-sen-cool-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 focus:border-sen-primary-300 transition-all"
                    />
                  </div>

                  {/* 身份类型 */}
                  <div>
                    <label className="block text-sm font-medium text-sen-cool-700 mb-2">
                      身份类型 <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={formData.identityType}
                      onChange={(e) => handleChange('identityType', e.target.value)}
                      className="w-full bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 focus:border-sen-primary-300 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">请选择身份类型</option>
                      {identityOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* 咨询方向 */}
                  <div>
                    <label className="block text-sm font-medium text-sen-cool-700 mb-2">
                      咨询方向 <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={formData.direction}
                      onChange={(e) => handleChange('direction', e.target.value)}
                      className="w-full bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 focus:border-sen-primary-300 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">请选择咨询方向</option>
                      {directionOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 需求描述 */}
                <div className="mt-5">
                  <label className="block text-sm font-medium text-sen-cool-700 mb-2">
                    需求描述
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="请简要描述您的需求..."
                    rows={4}
                    className="w-full bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-700 placeholder:text-sen-cool-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 focus:border-sen-primary-300 transition-all resize-none"
                  />
                </div>

                {/* 提交按钮 */}
                <div className="mt-6">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    disabled={!isValid || isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-sen-primary-600 text-white font-medium px-7 py-3.5 rounded-xl hover:bg-sen-primary-700 hover:shadow-lg hover:shadow-sen-primary-600/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
                  >
                    {isSubmitting ? '提交中...' : '提交咨询'}
                    {!isSubmitting && <Send className="w-4 h-4" />}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
