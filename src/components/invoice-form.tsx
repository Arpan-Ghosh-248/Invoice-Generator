'use client';

import React from 'react';
import { InvoiceData, InvoiceItem, PartyDetails } from '@/types';
import styles from './invoice-form.module.css';
import { Plus, Trash2, ChevronDown } from 'lucide-react';

interface Props {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
}

export const InvoiceForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof InvoiceData | string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      onChange({
        ...data,
        [parent]: {
          ...(data[parent as keyof InvoiceData] as any),
          [child]: value
        }
      });
    } else {
      onChange({ ...data, [field as keyof InvoiceData]: value });
    }
  };

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: any) => {
    const newItems = data.items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    handleChange('items', newItems);
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: crypto.randomUUID(),
      description: '',
      hsnSac: '',
      quantity: 1,
      unit: 'NOS',
      rate: 0,
      taxRate: 18,
    };
    handleChange('items', [...data.items, newItem]);
  };

  const removeItem = (id: string) => {
    handleChange('items', data.items.filter((item) => item.id !== id));
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.grid}>{children}</div>
    </section>
  );

  const PartyForm = ({ title, prefix, party }: { title: string; prefix: string; party: PartyDetails }) => (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.field}>
        <label>Name</label>
        <input
          type="text"
          value={party.name}
          onChange={(e) => handleChange(`${prefix}.name`, e.target.value)}
          placeholder="Entity Name"
        />
      </div>
      <div className={styles.field}>
        <label>Address</label>
        <textarea
          value={party.address}
          onChange={(e) => handleChange(`${prefix}.address`, e.target.value)}
          placeholder="Complete Address"
          rows={3}
        />
      </div>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label>GSTIN/UIN</label>
          <input
            type="text"
            value={party.gstin}
            onChange={(e) => handleChange(`${prefix}.gstin`, e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label>State</label>
          <input
            type="text"
            value={party.stateName}
            onChange={(e) => handleChange(`${prefix}.stateName`, e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label>State Code</label>
          <input
            type="text"
            value={party.stateCode}
            onChange={(e) => handleChange(`${prefix}.stateCode`, e.target.value)}
          />
        </div>
      </div>
    </section>
  );

  return (
    <div className={styles.container}>
      {/* 1. Header Meta */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>E-Invoice Meta</h3>
        <div className={styles.field}>
          <label>IRN</label>
          <input type="text" value={data.irn} onChange={(e) => handleChange('irn', e.target.value)} />
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Ack No.</label>
            <input type="text" value={data.ackNo} onChange={(e) => handleChange('ackNo', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Ack Date</label>
            <input type="text" value={data.ackDate} onChange={(e) => handleChange('ackDate', e.target.value)} />
          </div>
        </div>
      </section>

      {/* 2. Seller Details */}
      <PartyForm title="Seller Details" prefix="seller" party={data.seller} />

      {/* 3. Logistics details Grid */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Invoice & Logistics</h3>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Invoice No.</label>
            <input value={data.invoiceNumber} onChange={(e) => handleChange('invoiceNumber', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>E-Way Bill No.</label>
            <input value={data.eWayBillNo} onChange={(e) => handleChange('eWayBillNo', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Date (Dated)</label>
            <input value={data.date} onChange={(e) => handleChange('date', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Delivery Note</label>
            <input value={data.deliveryNote} onChange={(e) => handleChange('deliveryNote', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Mode/Terms of Payment</label>
            <input value={data.modePayment} onChange={(e) => handleChange('modePayment', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Reference No. & Date</label>
            <input value={data.refNoDate} onChange={(e) => handleChange('refNoDate', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Buyer Order No.</label>
            <input value={data.buyerOrderNo} onChange={(e) => handleChange('buyerOrderNo', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Order Date</label>
            <input value={data.orderDate} onChange={(e) => handleChange('orderDate', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Dispatch Doc No.</label>
            <input value={data.dispatchDocNo} onChange={(e) => handleChange('dispatchDocNo', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Dispatched through</label>
            <input value={data.dispatchedThrough} onChange={(e) => handleChange('dispatchedThrough', e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Destination</label>
            <input value={data.destination} onChange={(e) => handleChange('destination', e.target.value)} />
          </div>
        </div>
      </section>

      {/* 4. Buyer & Consignee */}
      <div className={styles.row}>
        <PartyForm title="Consignee (Ship To)" prefix="consignee" party={data.consignee} />
        <PartyForm title="Buyer (Bill To)" prefix="buyer" party={data.buyer} />
      </div>

      {/* 5. Line Items */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Goods & Services</h3>
          <button className={styles.addBtn} onClick={addItem}>
            <Plus size={14} /> Add Item
          </button>
        </div>
        <div className={styles.itemsTable}>
          <div className={styles.tableHeader}>
            <span className={styles.colDesc}>Description</span>
            <span className={styles.colHSN}>HSN/SAC</span>
            <span className={styles.colQty}>Qty</span>
            <span className={styles.colUnit}>Unit</span>
            <span className={styles.colRate}>Rate</span>
            <span className={styles.colTax}>GST%</span>
            <span className={styles.colAction}></span>
          </div>
          {data.items.map((item) => (
            <div key={item.id} className={styles.tableRow}>
              <div className={styles.colDesc}>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                />
              </div>
              <div className={styles.colHSN}>
                <input
                  type="text"
                  value={item.hsnSac}
                  onChange={(e) => handleItemChange(item.id, 'hsnSac', e.target.value)}
                />
              </div>
              <div className={styles.colQty}>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(item.id, 'quantity', Number(e.target.value))}
                />
              </div>
              <div className={styles.colUnit}>
                <input
                  type="text"
                  value={item.unit}
                  onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                />
              </div>
              <div className={styles.colRate}>
                <input
                  type="number"
                  value={item.rate}
                  onChange={(e) => handleItemChange(item.id, 'rate', Number(e.target.value))}
                />
              </div>
              <div className={styles.colTax}>
                <select
                  value={item.taxRate}
                  onChange={(e) => handleItemChange(item.id, 'taxRate', Number(e.target.value))}
                >
                  <option value={0}>0%</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18%</option>
                  <option value={28}>28%</option>
                </select>
              </div>
              <div className={styles.colAction}>
                <button className={styles.removeBtn} onClick={() => removeItem(item.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Legal & Terms */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Declaration</h3>
        <textarea
          value={data.declaration}
          onChange={(e) => handleChange('declaration', e.target.value)}
          rows={3}
        />
      </section>
    </div>
  );
};
