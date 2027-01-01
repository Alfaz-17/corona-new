'use client';

import { useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { trackConversion } from '@/lib/analytics';

export function EnquiryModal({ productName }: { productName?: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const rfqStartedRef = useRef(false);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) rfqStartedRef.current = false;
  };

  const handleFormStart = () => {
    if (rfqStartedRef.current) return;
    rfqStartedRef.current = true;
    trackConversion('rfq_form_start', {
      form_type: 'enquiry_modal',
      product: productName || undefined,
    });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const contact = String(formData.get('contact') || '').trim();
    const isEmail = contact.includes('@');
    const qty = Math.max(1, Number(formData.get('quantity')) || 1);
    const productInfo = String(formData.get('productInfo') || productName || '').trim();

    const data = {
      name: String(formData.get('name') || '').trim(),
      email: isEmail ? contact : '',
      phone: !isEmail ? contact : '',
      company: '',
      message: `Product: ${productInfo}\nQuantity: ${qty}`,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        trackConversion('rfq_form_submit', {
          method: 'enquiry_modal',
          product: productInfo || undefined,
          quantity: qty,
        });
        trackConversion('generate_lead', {
          method: 'enquiry_modal',
          product: productInfo || undefined,
        });
        rfqStartedRef.current = false;
        setTimeout(() => {
          setOpen(false);
          setSuccess(false);
        }, 2000);
      } else {
        alert('Failed to send enquiry');
      }
    } catch (error) {
      console.error(error);
      alert('Error sending enquiry');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="w-full md:w-auto"
          onClick={() =>
            trackConversion('product_enquiry_click', {
              item_name: productName || undefined,
              label: 'Request Quote',
            })
          }
        >
          Request Quote
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-2xl">
        <DialogHeader>
          <DialogTitle>Request Quick Quote</DialogTitle>
        </DialogHeader>
        {success ? (
          <div className="text-center text-emerald-600 py-8">
            <p className="font-bold">Quote Request Sent!</p>
            <p className="text-sm text-muted-foreground">We will get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} onFocus={handleFormStart} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name / Company Name *</Label>
              <Input id="name" name="name" required placeholder="Your name or company name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact">Email / Contact (Phone or WhatsApp) *</Label>
              <Input id="contact" name="contact" required placeholder="email@company.com or +91 XXXXX XXXXX" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="productInfo">Product Info</Label>
              <Textarea
                id="productInfo"
                name="productInfo"
                rows={2}
                defaultValue={productName || ''}
                className="bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quantity">Quantity (Optional)</Label>
              <Input id="quantity" name="quantity" type="number" min={1} defaultValue={1} className="w-28" />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Sending...' : 'Submit Quote Request'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
