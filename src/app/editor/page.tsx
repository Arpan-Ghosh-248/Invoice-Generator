'use client';

import React, { useState, useEffect } from 'react';
import { InvoiceData } from '@/types';
import { InvoiceForm } from '@/components/invoice-form';
import { InvoicePreview } from '@/components/invoice-preview';
import styles from './editor.module.css';
import { Download, ChevronLeft, LayoutPanelLeft, Eye } from 'lucide-react';
import Link from 'next/link';

import { PDFDownloadLink } from '@react-pdf/renderer';
import { InvoicePDF } from '@/components/invoice-pdf';

const initialData: InvoiceData = {
  irn: '8b841a96fe20d52b3727e3f1870b29348c47b2a106bb0e7b98973ff3f420e83b',
  ackNo: '112525953168307',
  ackDate: '23-Jul-25',
  invoiceNumber: '25-26/423',
  eWayBillNo: '122167873023',
  date: '23-Jul-25',
  deliveryNote: '',
  modePayment: '',
  refNoDate: '',
  otherRefs: '',
  buyerOrderNo: '',
  orderDate: '',
  dispatchDocNo: '',
  deliveryNoteDate: '',
  dispatchedThrough: '',
  destination: '',
  termsOfDelivery: '',
  seller: {
    name: 'KEHANSRI TECHNOLOGIES & SERVICES PVT LTD.',
    address: 'Plot no 2-55, Gachibowli, Sri shyam nagar, Telecomm nagar\nHyderabad, Rangareddy, Telangana',
    gstin: '36AAGCK7525D1ZL',
    stateName: 'Telangana',
    stateCode: '36',
    email: 'Tarun.Dixit@kehansri.com'
  },
  consignee: {
    name: 'BLUE PLANET ENVIRO TECHNOLOGIES',
    address: 'Plot No 18, D No 08-387/1/C, Saibaba nagar, Road No 2,\nNear Padma Nagar Ring Road, Hyderabad',
    gstin: '36AJJPG5739J1ZV',
    stateName: 'Telangana',
    stateCode: '36'
  },
  buyer: {
    name: 'BLUE PLANET ENVIRO TECHNOLOGIES',
    address: 'Plot No 18, D No 08-387/1/C, Saibaba nagar, Road No 2,\nNear Padma Nagar Ring Road, Hyderabad',
    gstin: '36AJJPG5739J1ZV',
    stateName: 'Telangana',
    stateCode: '36'
  },
  items: [
    {
      id: '1',
      description: 'TATA POWER SOLAR SYSTEM 4KW 560WP DCR',
      hsnSac: '85414300',
      quantity: 1,
      unit: 'SET',
      rate: 154000,
      taxRate: 12
    }
  ],
  currency: 'INR',
  declaration: 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.'
};

export default function EditorPage() {
  const [data, setData] = useState<InvoiceData>(initialData);
  const [isMounted, setIsMounted] = useState(false);
  const [viewMode, setViewMode] = useState<'both' | 'form' | 'preview'>('both');

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('gst-invoice-data');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved data');
      }
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('gst-invoice-data', JSON.stringify(data));
    }
  }, [data, isMounted]);

  if (!isMounted) return null;

  return (
    <main className={styles.main}>
      {/* Sub-header Actions */}
      <div className={styles.subHeader}>
        <div className={styles.navGroup}>
          <Link href="/" className={styles.backBtn}>
            <ChevronLeft size={16} />
            Home
          </Link>
          <div className={styles.divider} />
          <h2 className={styles.subTitle}>Invoicing Workspace</h2>
        </div>

        <div className={styles.viewControls}>
          <button 
            className={`${styles.viewBtn} ${viewMode === 'form' ? styles.active : ''}`}
            onClick={() => setViewMode('form')}
          >
            <LayoutPanelLeft size={16} />
            Form
          </button>
          <button 
            className={`${styles.viewBtn} ${viewMode === 'both' ? styles.active : ''}`}
            onClick={() => setViewMode('both')}
          >
            Split View
          </button>
          <button 
            className={`${styles.viewBtn} ${viewMode === 'preview' ? styles.active : ''}`}
            onClick={() => setViewMode('preview')}
          >
            <Eye size={16} />
            Preview
          </button>
        </div>

        <div className={styles.actions}>
          <PDFDownloadLink
            document={<InvoicePDF data={data} />}
            fileName={`GST_Invoice_${data.invoiceNumber || 'DOC'}.pdf`}
          >
            {({ loading }) => (
              <button className="btn-primary" disabled={loading} style={{ padding: '8px 20px', fontSize: '0.8125rem' }}>
                <Download size={14} />
                {loading ? 'Processing...' : 'Export PDF'}
              </button>
            )}
          </PDFDownloadLink>
        </div>
      </div>

      <div className={`${styles.content} ${styles[viewMode]}`}>
        {(viewMode === 'both' || viewMode === 'form') && (
          <div className={`${styles.editorSection} animate-fade-in`}>
            <div className={styles.floatingCard}>
              <InvoiceForm data={data} onChange={setData} />
            </div>
          </div>
        )}
        {(viewMode === 'both' || viewMode === 'preview') && (
          <div className={`${styles.previewSection} animate-fade-in`}>
            <InvoicePreview data={data} />
          </div>
        )}
      </div>
    </main>
  );
}
