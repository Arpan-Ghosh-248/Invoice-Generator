'use client';

import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { InvoiceData } from '@/types';
import { toIndianWords } from '@/lib/utils';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#000',
  },
  table: {
    width: '100%',
    borderWidth: 0.5,
    borderColor: '#000',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderColor: '#000',
  },
  cell: {
    padding: 4,
    borderRightWidth: 0.5,
    borderColor: '#000',
  },
  noBorderRight: {
    borderRightWidth: 0,
  },
  noBorderBottom: {
    borderBottomWidth: 0,
  },
  bold: {
    fontWeight: 'bold',
  },
  headerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5,
    borderBottomWidth: 0.5,
    marginBottom: 5,
  },
  metaSection: {
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  metaLabel: {
    width: 60,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 8,
    textTransform: 'uppercase',
    color: '#444',
    marginBottom: 2,
  },
  partyName: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  itemsHeader: {
    backgroundColor: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textRight: {
    textAlign: 'right',
  },
  textCenter: {
    textAlign: 'center',
  },
  footer: {
    marginTop: 10,
  },
  declarationBox: {
    padding: 5,
    fontSize: 7,
  },
  signatoryBox: {
    flex: 1,
    padding: 5,
    textAlign: 'right',
    borderLeftWidth: 0.5,
  }
});

interface Props {
  data: InvoiceData;
}

export const InvoicePDF: React.FC<Props> = ({ data }) => {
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
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Title */}
        <View style={{ textAlign: 'center', marginBottom: 10 }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Tax Invoice</Text>
        </View>

        {/* Top Meta Info */}
        <View style={styles.metaSection}>
          <View style={styles.metaRow}><Text style={styles.metaLabel}>IRN</Text><Text>: {data.irn}</Text></View>
          <View style={styles.metaRow}><Text style={styles.metaLabel}>Ack No.</Text><Text>: {data.ackNo}</Text></View>
          <View style={styles.metaRow}><Text style={styles.metaLabel}>Ack Date</Text><Text>: {data.ackDate}</Text></View>
        </View>

        <View style={styles.table}>
          {/* Company & Details Header */}
          <View style={styles.row}>
            <View style={[styles.cell, { flex: 2 }]}>
              <Text style={styles.partyName}>{data.seller.name}</Text>
              <Text>{data.seller.address}</Text>
              <Text style={{ marginTop: 4 }}>GSTIN/UIN: <Text style={styles.bold}>{data.seller.gstin}</Text></Text>
              <Text>State Name: {data.seller.stateName}, Code: {data.seller.stateCode}</Text>
              <Text>E-Mail: {data.seller.email}</Text>
            </View>
            <View style={[styles.cell, { flex: 1.5, borderRightWidth: 0 }]}>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4, marginTop: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Invoice No.</Text><Text style={styles.bold}>{data.invoiceNumber}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Dated</Text><Text style={styles.bold}>{data.date}</Text></View>
              </View>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Delivery Note</Text><Text style={styles.bold}>{data.deliveryNote}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Mode/Terms of Payment</Text></View>
              </View>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Reference No. & Date</Text><Text style={styles.bold}>{data.refNoDate}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Other References</Text></View>
              </View>
            </View>
          </View>

          {/* Parties: Consignee & Buyer */}
          <View style={styles.row}>
            <View style={[styles.cell, { flex: 1 }]}>
              <Text style={styles.sectionTitle}>Consignee (Ship to)</Text>
              <Text style={styles.partyName}>{data.consignee.name}</Text>
              <Text>{data.consignee.address}</Text>
              <Text style={{ marginTop: 4 }}>GSTIN/UIN: <Text style={styles.bold}>{data.consignee.gstin}</Text></Text>
              <Text>State Name: {data.consignee.stateName}, Code: {data.consignee.stateCode}</Text>
            </View>
            <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4, marginTop: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Buyer's Order No.</Text><Text style={styles.bold}>{data.buyerOrderNo}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Dated</Text><Text style={styles.bold}>{data.orderDate}</Text></View>
              </View>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Dispatch Doc No.</Text><Text style={styles.bold}>{data.dispatchDocNo}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Delivery Note Date</Text></View>
              </View>
              <View style={[styles.row, { borderBottomWidth: 0.5, marginLeft: -4, marginRight: -4 }]}>
                <View style={[styles.cell, { flex: 1 }]}><Text>Dispatched through</Text><Text style={styles.bold}>{data.dispatchedThrough}</Text></View>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Destination</Text><Text style={styles.bold}>{data.destination}</Text></View>
              </View>
              <View style={[styles.row, { borderBottomWidth: 0, marginLeft: -4, marginRight: -4, marginBottom: -4 }]}>
                <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Terms of Delivery</Text><Text style={styles.bold}>{data.termsOfDelivery}</Text></View>
              </View>
            </View>
          </View>

          {/* Buyer redundant block or same? (In screenshot, Buyer is duplicated under Consignee if same) */}
          <View style={styles.row}>
            <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}>
              <Text style={styles.sectionTitle}>Buyer (Bill to)</Text>
              <Text style={styles.partyName}>{data.buyer.name}</Text>
              <Text>{data.buyer.address}</Text>
              <Text style={{ marginTop: 4 }}>GSTIN/UIN: <Text style={styles.bold}>{data.buyer.gstin}</Text></Text>
              <Text>State Name: {data.buyer.stateName}, Code: {data.buyer.stateCode}</Text>
            </View>
            <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}></View>
          </View>

          {/* Items Header */}
          <View style={[styles.row, styles.itemsHeader]}>
            <View style={[styles.cell, { flex: 0.4 }]}><Text>Sl No.</Text></View>
            <View style={[styles.cell, { flex: 4 }]}><Text>Description of Goods</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>HSN/SAC</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Quantity</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Rate</Text></View>
            <View style={[styles.cell, { flex: 0.5 }]}><Text>per</Text></View>
            <View style={[styles.cell, { flex: 1.2, borderRightWidth: 0 }]}><Text>Amount</Text></View>
          </View>

          {/* Items Body */}
          {data.items.map((item, index) => (
            <View key={item.id} style={[styles.row, { borderBottomWidth: index === data.items.length - 1 ? 0 : 0.5 }]}>
              <View style={[styles.cell, { flex: 0.4, textAlign: 'center' }]}><Text>{index + 1}</Text></View>
              <View style={[styles.cell, { flex: 4 }]}><Text style={styles.bold}>{item.description}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'center' }]}><Text>{item.hsnSac}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'center' }]}><Text style={styles.bold}>{item.quantity} {item.unit}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{item.rate.toLocaleString()}</Text></View>
              <View style={[styles.cell, { flex: 0.5, textAlign: 'center' }]}><Text>{item.unit}</Text></View>
              <View style={[styles.cell, { flex: 1.2, textAlign: 'right', borderRightWidth: 0 }]}><Text style={styles.bold}>{(item.quantity * item.rate).toLocaleString()}.00</Text></View>
            </View>
          ))}

          {/* Totals Row */}
          <View style={[styles.row, { backgroundColor: '#f9f9f9', fontWeight: 'bold' }]}>
            <View style={[styles.cell, { flex: 5.4, textAlign: 'right' }]}><Text>Total</Text></View>
            <View style={[styles.cell, { flex: 1, textAlign: 'center' }]}><Text>{data.items.reduce((s, i) => s + i.quantity, 0)} {data.items[0]?.unit}</Text></View>
            <View style={[styles.cell, { flex: 1.5 }]}></View>
            <View style={[styles.cell, { flex: 1.2, textAlign: 'right', borderRightWidth: 0 }]}><Text>₹ {subtotal.toLocaleString()}.00</Text></View>
          </View>
        </View>

        {/* Amount in words */}
        <View style={{ marginTop: 10, padding: 5, borderBottomWidth: 0.5 }}>
          <Text style={{ fontSize: 8 }}>Amount Chargeable (in words)</Text>
          <Text style={styles.bold}>INR {toIndianWords(grandTotal)}</Text>
        </View>

        {/* Tax Table */}
        <View style={[styles.table, { marginTop: 10 }]}>
          <View style={[styles.row, styles.itemsHeader]}>
            <View style={[styles.cell, { flex: 1 }]}><Text>HSN/SAC</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Taxable Value</Text></View>
            <View style={[styles.cell, { flex: 2 }]}><Text>CGST</Text></View>
            <View style={[styles.cell, { flex: 2 }]}><Text>SGST/UTGST</Text></View>
            <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}><Text>Total Tax Amount</Text></View>
          </View>
          <View style={[styles.row]}>
            <View style={[styles.cell, { flex: 1 }]}></View>
            <View style={[styles.cell, { flex: 1 }]}></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Rate</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Amount</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Rate</Text></View>
            <View style={[styles.cell, { flex: 1 }]}><Text>Amount</Text></View>
            <View style={[styles.cell, { flex: 1, borderRightWidth: 0 }]}></View>
          </View>
          {Object.entries(hsnGroups).map(([hsn, g]) => (
            <View key={hsn} style={styles.row}>
              <View style={[styles.cell, { flex: 1 }]}><Text>{hsn}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{g.taxableValue.toLocaleString()}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'center' }]}><Text>{g.taxRate/2}%</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{(g.taxAmount/2).toLocaleString()}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'center' }]}><Text>{g.taxRate/2}%</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{(g.taxAmount/2).toLocaleString()}</Text></View>
              <View style={[styles.cell, { flex: 1, textAlign: 'right', borderRightWidth: 0 }]}><Text>{g.taxAmount.toLocaleString()}</Text></View>
            </View>
          ))}
          <View style={[styles.row, { fontWeight: 'bold' }]}>
            <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>Total</Text></View>
            <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{subtotal.toLocaleString()}</Text></View>
            <View style={[styles.cell, { flex: 1 }]}></View>
            <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{(totalTax/2).toLocaleString()}</Text></View>
            <View style={[styles.cell, { flex: 1 }]}></View>
            <View style={[styles.cell, { flex: 1, textAlign: 'right' }]}><Text>{(totalTax/2).toLocaleString()}</Text></View>
            <View style={[styles.cell, { flex: 1, textAlign: 'right', borderRightWidth: 0 }]}><Text>{totalTax.toLocaleString()}</Text></View>
          </View>
        </View>

        <View style={{ marginTop: 5 }}>
          <Text style={{ fontSize: 8 }}>Tax Amount (in words): <Text style={styles.bold}>INR {toIndianWords(totalTax)}</Text></Text>
        </View>

        {/* Footer Declaration & Signatory */}
        <View style={[styles.table, { marginTop: 10 }]}>
          <View style={styles.row}>
            <View style={{ flex: 1.5, padding: 5 }}>
              <Text style={styles.bold}>Declaration:</Text>
              <Text style={{ fontSize: 7, marginTop: 4 }}>{data.declaration}</Text>
            </View>
            <View style={styles.signatoryBox}>
              <Text style={{ fontSize: 7 }}>for {data.seller.name}</Text>
              <View style={{ marginTop: 30 }}><Text style={styles.bold}>Authorised Signatory</Text></View>
            </View>
          </View>
        </View>

        <View style={{ textAlign: 'center', marginTop: 10 }}>
          <Text style={{ fontSize: 7 }}>This is a Computer Generated Invoice</Text>
        </View>
      </Page>
    </Document>
  );
};
