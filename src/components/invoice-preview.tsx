'use client';

import React from 'react';
import { InvoiceData } from '@/types';
import styles from './invoice-preview.module.css';
import { toIndianWords } from '@/lib/utils';

interface Props {
  data: InvoiceData;
}

export const InvoicePreview: React.FC<Props> = ({ data }) => {
  const paperRef = React.useRef<HTMLDivElement>(null);

  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const totalTax = data.items.reduce((sum, item) => sum + (item.quantity * item.rate * item.taxRate / 100), 0);
  const grandTotal = subtotal + totalTax;

  const hsnGroups = data.items.reduce((acc, item) => {
    if (!acc[item.hsnSac]) {
      acc[item.hsnSac] = { taxableValue: 0, taxRate: item.taxRate, taxAmount: 0 };
    }
    const taxable = item.quantity * item.rate;
    const tax = (taxable * item.taxRate) / 100;
    acc[item.hsnSac].taxableValue += taxable;
    acc[item.hsnSac].taxAmount += tax;
    return acc;
  }, {} as Record<string, { taxableValue: number; taxRate: number; taxAmount: number }>);

  return (
    <div className={styles.container}>
      <div className={styles.paper}>
        <div className={styles.headerTitle}>Tax Invoice</div>

        {/* Meta Section */}
        <div className={styles.metaSection}>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>IRN</span>
            <span className={styles.metaValue}>: {data.irn}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Ack No.</span>
            <span className={styles.metaValue}>: {data.ackNo}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Ack Date</span>
            <span className={styles.metaValue}>: {data.ackDate}</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className={styles.gstGrid}>
          {/* Row 1: Seller and Main Meta */}
          <div className={styles.gridRow}>
            <div className={`${styles.gridCell} ${styles.flex2}`}>
              <div className={styles.partyName}>{data.seller.name}</div>
              <div className={styles.partyAddress}>{data.seller.address}</div>
              <div className={styles.gstinLine}>GSTIN/UIN: <strong>{data.seller.gstin}</strong></div>
              <div>State Name: {data.seller.stateName}, Code: {data.seller.stateCode}</div>
              <div>E-Mail: {data.seller.email}</div>
            </div>
            <div className={`${styles.gridCell} ${styles.flex15} ${styles.noPadding}`}>
              <div className={styles.innerGrid}>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Invoice No.<br/><strong>{data.invoiceNumber}</strong></div>
                  <div className={styles.innerCell}>Dated<br/><strong>{data.date}</strong></div>
                </div>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Delivery Note<br/><strong>{data.deliveryNote}</strong></div>
                  <div className={styles.innerCell}>Mode/Terms of Payment</div>
                </div>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Reference No. & Date<br/><strong>{data.refNoDate}</strong></div>
                  <div className={styles.innerCell}>Other References</div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Consignee & Order Details */}
          <div className={styles.gridRow}>
            <div className={`${styles.gridCell} ${styles.flex1}`}>
              <div className={styles.sectionLabel}>Consignee (Ship to)</div>
              <div className={styles.partyName}>{data.consignee.name}</div>
              <div className={styles.partyAddress}>{data.consignee.address}</div>
              <div className={styles.gstinLine}>GSTIN/UIN: <strong>{data.consignee.gstin}</strong></div>
              <div>State Name: {data.consignee.stateName}, Code: {data.consignee.stateCode}</div>
            </div>
            <div className={`${styles.gridCell} ${styles.flex1} ${styles.noPadding}`}>
              <div className={styles.innerGrid}>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Buyer's Order No.<br/><strong>{data.buyerOrderNo}</strong></div>
                  <div className={styles.innerCell}>Dated<br/><strong>{data.orderDate}</strong></div>
                </div>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Dispatch Doc No.<br/><strong>{data.dispatchDocNo}</strong></div>
                  <div className={styles.innerCell}>Delivery Note Date</div>
                </div>
                <div className={styles.innerRow}>
                  <div className={styles.innerCell}>Dispatched through<br/><strong>{data.dispatchedThrough}</strong></div>
                  <div className={styles.innerCell}>Destination<br/><strong>{data.destination}</strong></div>
                </div>
                <div className={styles.innerRow} style={{ borderBottom: 'none' }}>
                  <div className={styles.innerCell} style={{ flex: 1 }}>Terms of Delivery<br/><strong>{data.termsOfDelivery}</strong></div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Buyer */}
          <div className={styles.gridRow}>
            <div className={`${styles.gridCell} ${styles.flex1}`}>
              <div className={styles.sectionLabel}>Buyer (Bill to)</div>
              <div className={styles.partyName}>{data.buyer.name}</div>
              <div className={styles.partyAddress}>{data.buyer.address}</div>
              <div className={styles.gstinLine}>GSTIN/UIN: <strong>{data.buyer.gstin}</strong></div>
              <div>State Name: {data.buyer.stateName}, Code: {data.buyer.stateCode}</div>
            </div>
            <div className={`${styles.gridCell} ${styles.flex1}`}></div>
          </div>

          {/* Items Table */}
          <div className={styles.itemsBlock}>
            <div className={styles.itemsHeader}>
              <div style={{ flex: 0.4 }}>Sl No.</div>
              <div style={{ flex: 4 }}>Description of Goods</div>
              <div style={{ flex: 1 }}>HSN/SAC</div>
              <div style={{ flex: 1 }}>Quantity</div>
              <div style={{ flex: 1 }}>Rate</div>
              <div style={{ flex: 0.5 }}>per</div>
              <div style={{ flex: 1.2, textAlign: 'right' }}>Amount</div>
            </div>
            {data.items.map((item, idx) => (
              <div key={item.id} className={styles.itemsRow}>
                <div style={{ flex: 0.4 }}>{idx + 1}</div>
                <div style={{ flex: 4 }}><strong>{item.description}</strong></div>
                <div style={{ flex: 1 }}>{item.hsnSac}</div>
                <div style={{ flex: 1 }}><strong>{item.quantity} {item.unit}</strong></div>
                <div style={{ flex: 1, textAlign: 'right' }}>{item.rate.toLocaleString()}</div>
                <div style={{ flex: 0.5 }}>{item.unit}</div>
                <div style={{ flex: 1.2, textAlign: 'right' }}><strong>{(item.quantity * item.rate).toLocaleString()}.00</strong></div>
              </div>
            ))}
            {/* Totals Row */}
            <div className={styles.totalRow}>
              <div style={{ flex: 5.4, textAlign: 'right', paddingRight: 10 }}>Total</div>
              <div style={{ flex: 1 }}><strong>{data.items.reduce((s, i) => s + i.quantity, 0)} {data.items[0]?.unit}</strong></div>
              <div style={{ flex: 1.5 }}></div>
              <div style={{ flex: 1.2, textAlign: 'right' }}><strong>₹ {subtotal.toLocaleString()}.00</strong></div>
            </div>
          </div>
        </div>

        {/* Amount in words */}
        <div className={styles.wordAmount}>
          <div>Amount Chargeable (in words)</div>
          <div className={styles.largeWords}>INR {toIndianWords(grandTotal)}</div>
        </div>

        {/* Tax Table */}
        <div className={styles.taxTable}>
          <div className={styles.taxHeader}>
            <div className={styles.taxColHsn}>HSN/SAC</div>
            <div className={styles.taxColVal}>Taxable Value</div>
            <div className={styles.taxColCgst}>
              <div className={styles.taxRegionTitle}>CGST</div>
              <div className={styles.taxSubHeader}>
                <div>Rate</div>
                <div>Amount</div>
              </div>
            </div>
            <div className={styles.taxColSgst}>
              <div className={styles.taxRegionTitle}>SGST/UTGST</div>
              <div className={styles.taxSubHeader}>
                <div>Rate</div>
                <div>Amount</div>
              </div>
            </div>
            <div className={styles.taxColTotal}>Total Tax Amount</div>
          </div>
          
          {Object.entries(hsnGroups).map(([hsn, g]) => (
            <div key={hsn} className={styles.taxRow}>
              <div className={styles.taxColHsn}>{hsn}</div>
              <div className={`${styles.taxColVal} ${styles.textRight}`}>{g.taxableValue.toLocaleString()}</div>
              <div className={styles.taxColCgst}>
                <div className={styles.taxSubRow}>
                  <div>{g.taxRate/2}%</div>
                  <div>{(g.taxAmount/2).toLocaleString()}</div>
                </div>
              </div>
              <div className={styles.taxColSgst}>
                <div className={styles.taxSubRow}>
                  <div>{g.taxRate/2}%</div>
                  <div>{(g.taxAmount/2).toLocaleString()}</div>
                </div>
              </div>
              <div className={`${styles.taxColTotal} ${styles.textRight}`}>{g.taxAmount.toLocaleString()}</div>
            </div>
          ))}
          <div className={styles.taxTotalRow}>
            <div className={styles.taxColHsn} style={{ textAlign: 'right' }}>Total</div>
            <div className={`${styles.taxColVal} ${styles.textRight}`}>{subtotal.toLocaleString()}</div>
            <div className={styles.taxColCgst}>
              <div className={styles.taxSubRow}>
                <div></div>
                <div>{(totalTax/2).toLocaleString()}</div>
              </div>
            </div>
            <div className={styles.taxColSgst}>
              <div className={styles.taxSubRow}>
                <div></div>
                <div>{(totalTax/2).toLocaleString()}</div>
              </div>
            </div>
            <div className={`${styles.taxColTotal} ${styles.textRight}`}>{totalTax.toLocaleString()}</div>
          </div>
        </div>

        <div className={styles.taxTotalWords}>
          Tax Amount (in words): <strong>INR {toIndianWords(totalTax)}</strong>
        </div>

        <div className={styles.footerBranding}>
          <div className={styles.declaration}>
            <strong>Declaration:</strong>
            <p>{data.declaration}</p>
          </div>
          <div className={styles.signatory}>
            <p>for {data.seller.name}</p>
            <div className={styles.sigPlaceholder}>Authorised Signatory</div>
          </div>
        </div>
      </div>
    </div>
  );
};
