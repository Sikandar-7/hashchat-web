/**
 * Ready-made templates for /whatsapp-message-template-examples, in English
 * and Urdu. Every one has to pass our own checker without an error or a
 * warning (src/lib/template-check.ts); test that after changing any of them.
 * Categories follow Meta's own examples on its categorization page.
 */
type Wording = { body: string; buttons?: readonly string[] };

export type TemplateExample = {
  id: string;
  title: string;
  category: "marketing" | "utility";
  /** What each variable holds, in order. */
  variables: readonly string[];
  en: Wording;
  ur: Wording;
  /** Why it is written this way. */
  note: string;
};

export const templateExamples: readonly TemplateExample[] = [
  {
    id: "order-received",
    title: "Order received",
    category: "utility",
    variables: ["customer's name", "order number", "total"],
    en: {
      body: "Hello {{1}}, we have received your order {{2}}. The total is PKR {{3}}. We will message you again when it leaves our shop.",
    },
    ur: {
      body: "السلام علیکم {{1}}، ہمیں آپ کا آرڈر {{2}} مل گیا ہے۔ کل رقم {{3}} روپے ہے۔ آرڈر روانہ ہونے پر ہم آپ کو دوبارہ اطلاع دیں گے۔",
    },
    note: "The order number is what makes it a utility message: it is about something this customer did.",
  },
  {
    id: "cod-confirm",
    title: "Cash on delivery confirmation",
    category: "utility",
    variables: ["customer's name", "order number", "total", "address"],
    en: {
      body: "Hello {{1}}, please confirm your cash on delivery order {{2}}. You will pay PKR {{3}} to the rider at {{4}}. We pack the order as soon as you confirm.",
      buttons: ["Confirm order", "Cancel order"],
    },
    ur: {
      body: "السلام علیکم {{1}}، براہ کرم اپنے آرڈر {{2}} کی تصدیق کریں۔ آپ {{3}} روپے رائیڈر کو اس پتے پر ادا کریں گے: {{4}}۔ تصدیق ہوتے ہی ہم آرڈر پیک کر دیں گے۔",
      buttons: ["آرڈر کنفرم کریں", "آرڈر منسوخ کریں"],
    },
    note: "Two buttons get more answers than “reply YES”. Showing the address lets the customer catch a mistake before the parcel leaves.",
  },
  {
    id: "dispatched",
    title: "Order dispatched",
    category: "utility",
    variables: ["customer's name", "order number", "courier", "tracking number", "delivery day"],
    en: {
      body: "Hello {{1}}, your order {{2}} has been handed to {{3}}. The tracking number is {{4}} and it should reach you by {{5}}. Please keep the cash ready for the rider.",
    },
    ur: {
      body: "السلام علیکم {{1}}، آپ کا آرڈر {{2}} کوریئر {{3}} کے حوالے کر دیا گیا ہے۔ ٹریکنگ نمبر {{4}} ہے اور آرڈر {{5}} تک پہنچ جائے گا۔ براہ کرم رائیڈر کے لیے رقم تیار رکھیں۔",
    },
    note: "It answers “where is my parcel” before the customer has to ask.",
  },
  {
    id: "appointment",
    title: "Appointment reminder",
    category: "utility",
    variables: ["customer's name", "clinic or salon", "date", "time"],
    en: {
      body: "Hello {{1}}, this is a reminder of your appointment at {{2}} on {{3}} at {{4}}. If you need another time, press the button below.",
      buttons: ["I will come", "Change the time"],
    },
    ur: {
      body: "السلام علیکم {{1}}، {{2}} میں آپ کی اپائنٹمنٹ {{3}} کو {{4}} بجے ہے۔ اگر وقت بدلنا ہو تو نیچے والا بٹن دبائیں۔",
      buttons: ["میں آؤں گا", "وقت تبدیل کریں"],
    },
    note: "For a clinic, leave the treatment out of the message. Phones get read by other people in the house.",
  },
  {
    id: "payment-due",
    title: "Payment reminder",
    category: "utility",
    variables: ["customer's name", "amount", "invoice number", "due date"],
    en: {
      body: "Hello {{1}}, your payment of PKR {{2}} for invoice {{3}} is due on {{4}}. If you have already paid, please ignore this message. If you need more time, reply here.",
    },
    ur: {
      body: "السلام علیکم {{1}}، آپ کی {{2}} روپے کی ادائیگی، انوائس {{3}}، کی آخری تاریخ {{4}} ہے۔ اگر آپ ادا کر چکے ہیں تو اس پیغام کو نظر انداز کریں۔ مزید وقت چاہیے ہو تو یہیں جواب دیں۔",
    },
    note: "No threats. Meta rejects reminders that mention legal action or naming people publicly.",
  },
  {
    id: "school-fee",
    title: "School or academy fee",
    category: "utility",
    variables: ["student's name", "month", "amount", "due date"],
    en: {
      body: "Dear parent, the fee of {{1}} for {{2}} is PKR {{3}} and is due on {{4}}. Please reply here if you have a question about it.",
    },
    ur: {
      body: "محترم والدین، {{1}} کی {{2}} کی فیس {{3}} روپے ہے، جس کی آخری تاریخ {{4}} ہے۔ کوئی سوال ہو تو یہیں جواب دیں۔",
    },
    note: "Send it to the number the parents gave for school messages, one student in each message.",
  },
  {
    id: "repair-ready",
    title: "Repair ready to collect",
    category: "utility",
    variables: ["customer's name", "item", "bill", "closing time"],
    en: {
      body: "Hello {{1}}, your {{2}} has been repaired and is ready to collect. The bill is PKR {{3}}. Our shop is open until {{4}} today.",
    },
    ur: {
      body: "السلام علیکم {{1}}، آپ کا {{2}} ٹھیک ہو گیا ہے اور لے جانے کے لیے تیار ہے۔ بل {{3}} روپے ہے۔ ہماری دکان آج {{4}} بجے تک کھلی ہے۔",
    },
    note: "Works for phones, laptops, watches, cars and tailoring.",
  },
  {
    id: "feedback",
    title: "Feedback on an order",
    category: "utility",
    variables: ["customer's name", "order number", "delivery date"],
    en: {
      body: "Hello {{1}}, your order {{2}} was delivered on {{3}}. Was everything all right? Your answer goes straight to our manager.",
      buttons: ["All good", "There is a problem"],
    },
    ur: {
      body: "السلام علیکم {{1}}، آپ کا آرڈر {{2}} مورخہ {{3}} کو پہنچا دیا گیا تھا۔ کیا سب کچھ ٹھیک ملا؟ آپ کا جواب سیدھا ہمارے منیجر تک جاتا ہے۔",
      buttons: ["سب ٹھیک ہے", "ایک مسئلہ ہے"],
    },
    note: "Name the order. Meta says a general request for feedback does not count as utility.",
  },
  {
    id: "eid-sale",
    title: "Eid sale",
    category: "marketing",
    variables: ["customer's name", "start date", "discount", "last date"],
    en: {
      body: "Hello {{1}}, our Eid sale starts on {{2}}. Every stitched suit is {{3}} off, in the shop and online, until {{4}}. Popular sizes usually go first.",
      buttons: ["See the collection", "Stop promotions"],
    },
    ur: {
      body: "السلام علیکم {{1}}، ہماری عید سیل {{2}} سے شروع ہو رہی ہے۔ دکان اور آن لائن، تمام سلے ہوئے سوٹوں پر {{3}} رعایت {{4}} تک دستیاب ہے۔ مقبول سائز عموماً پہلے ختم ہو جاتے ہیں۔",
      buttons: ["کلیکشن دیکھیں", "آفرز بند کریں"],
    },
    note: "The way out is a button, so a customer who has had enough presses that and not “Block”.",
  },
  {
    id: "back-in-stock",
    title: "Back in stock",
    category: "marketing",
    variables: ["customer's name", "product", "price"],
    en: {
      body: "Hello {{1}}, the {{2}} you asked about is back in stock at PKR {{3}}. Reply here and we will keep one aside for you.",
      buttons: ["Keep one for me", "Stop promotions"],
    },
    ur: {
      body: "السلام علیکم {{1}}، آپ نے جس {{2}} کا پوچھا تھا وہ دوبارہ دستیاب ہے، قیمت {{3}} روپے۔ یہیں جواب دیں، ہم ایک آپ کے لیے الگ رکھ دیں گے۔",
      buttons: ["میرے لیے رکھ دیں", "آفرز بند کریں"],
    },
    note: "It counts as marketing even though the customer asked. Meta says so for messages that recommend a product.",
  },
];
