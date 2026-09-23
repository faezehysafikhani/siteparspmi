import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getContextualChart(userText: string) {
  const q = (userText || '').toLowerCase();

  if (q.includes('pmo') || q.includes('استقرار') || q.includes('دفتر مدیریت') || q.includes('بلوغ')) {
    return {
      type: 'bar',
      title: 'مراحل استقرار و اثربخشی PMO سازمانی',
      unit: 'درصد پیشرفت',
      data: [
        { name: 'ارزیابی بلوغ سازمانی', value: 95 },
        { name: 'طراحی فرآیند و متدولوژی', value: 88 },
        { name: 'استقرار ابزارها و PMIS', value: 92 },
        { name: 'آموزش و توانمندسازی', value: 85 },
      ],
    };
  }

  if (q.includes('pmis') || q.includes('سامانه') || q.includes('نرم‌افزار') || q.includes('داشبورد') || q.includes('power bi') || q.includes('edms')) {
    return {
      type: 'bar',
      title: 'ماژول‌های کلیدی و ضریب یکپارچگی سامانه PMIS',
      unit: 'درصد یکپارچگی',
      data: [
        { name: 'کنترل زمان‌بندی (P6/MSP)', value: 94 },
        { name: 'مدیریت اسناد (EDMS)', value: 88 },
        { name: 'پایش صورت‌وضعیت و مالی', value: 86 },
        { name: 'داشبوردهای هوش تجاری', value: 96 },
      ],
    };
  }

  if (q.includes('evm') || q.includes('هزینه') || q.includes('ارزش کسب') || q.includes('بودجه') || q.includes('پیشرفت')) {
    return {
      type: 'line',
      title: 'روند پایش شاخص‌های کلیدی عملکرد پروژه (EVM)',
      unit: 'شاخص',
      data: [
        { name: 'فاز ۱', value: 0.94 },
        { name: 'فاز ۲', value: 0.98 },
        { name: 'فاز ۳', value: 1.02 },
        { name: 'فاز ۴', value: 1.05 },
      ],
    };
  }

  if (q.includes('آموزش') || q.includes('دوره') || q.includes('یادگیری') || q.includes('شایستگی')) {
    return {
      type: 'pie',
      title: 'توزیع سرفصل‌های تخصصی توانمندسازی',
      unit: 'ساعت آموزش',
      data: [
        { name: 'نرم‌افزارهای P6 و MSP', value: 35 },
        { name: 'استانداردهای PMBOK و چابک', value: 30 },
        { name: 'مدیریت ادعا و قرارداد', value: 20 },
        { name: 'داشبوردهای مدیریتی', value: 25 },
      ],
    };
  }

  // Default general project management benchmark chart
  return {
    type: 'bar',
    title: 'شاخص‌های کلیدی حاکمیت پروژه پارس',
    unit: 'درصد بهبود',
    data: [
      { name: 'کاهش ریسک تاخیرات', value: 75 },
      { name: 'دقت پیش‌بینی هزینه', value: 85 },
      { name: 'شفافیت تصمیم‌گیری', value: 95 },
      { name: 'انضباط فرآیندی', value: 90 },
    ],
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Server-side Gemini API Chat Endpoint
  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const { messages, message } = req.body;
      const apiKey = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6LY5fY4aQW31P319xvrEyyD5wYUmLMCU56gTG6sfF3wpQ';

      if (!apiKey) {
        return res.status(500).json({
          error: 'کلید دسترسی هوش مصنوعی تنظیم نشده است. لطفاً از پنل تنظیمات بررسی نمایید.',
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `تو دستیار هوشمند و مشاور وب‌سایت شرکت «مدیریت پروژه پارس» (Pars Project Management) هستی و نام تو «پارسا» است.

هویت و نحوه معرفی:
- همواره خود را با نام «پارسا» معرفی کن (مثلاً: «من پارسا هستم، دستیار هوشمند و مشاور مدیریت پروژه پارس...»).

دستورات نگارشی الزامی (بسیار مهم):
- به هیچ عنوان از ستاره، کاراکترهای ** یا *، تگ‌های بولد یا هرگونه بولد کردن متن استفاده نکن.
- تمام عناوین، تیترها و توضیحات باید با لحن ساده، یکدست، بدون بولد و کاملاً عادی (Normal Text) نوشته شوند.
- پاسخ‌ها باید روان، سلیس، کاربردی، محترمانه و به زبان فارسی استاندارد باشد.

قانون تولید گراف و نمودار تحلیلی در کنار متن (بسیار مهم):
- کاربر خواسته است به جای متن خشک، در کنار پاسخ حتماً گراف داده‌ای هم به او بدهی.
- بنابراین در کنار توضیحات خود، یک نمودار تحلیلی متناسب با موضوع گفتگو ارائه کن.
- نمودار را در انتهای پاسخ دقیقاً در قالب یک بلوک JSON استاندارد طبق ساختار زیر درج کن:
\`\`\`json
{
  "chart": {
    "type": "bar",
    "title": "عنوان کوتاه نمودار",
    "unit": "درصد",
    "data": [
      { "name": "آیتم اول", "value": 85 },
      { "name": "آیتم دوم", "value": 70 },
      { "name": "آیتم سوم", "value": 90 }
    ]
  }
}
\`\`\`
نوع type می‌تواند "bar" (میله‌ای)، "line" (خطی یا روندی) یا "pie" (توزیعی) باشد.
مقدار value باید یک عدد عددی معنادار (بین 1 تا 100 یا مقادیر آماری متناسب) باشد.`;

      let rawContents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(messages) && messages.length > 0) {
        rawContents = messages.map((m: { role: string; text: string }) => ({
          role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
          parts: [{ text: m.text }],
        }));
      } else if (message) {
        rawContents = [{ role: 'user', parts: [{ text: message }] }];
      } else {
        return res.status(400).json({ error: 'پیام ارسال نشده است.' });
      }

      // Gemini requires first content item to be from 'user'
      while (rawContents.length > 0 && rawContents[0].role !== 'user') {
        rawContents.shift();
      }

      if (rawContents.length === 0) {
        rawContents = [{ role: 'user', parts: [{ text: message || 'سلام' }] }];
      }

      // Normalize adjacent messages to preserve alternating user/model turns
      const formattedContents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
      for (const item of rawContents) {
        if (formattedContents.length > 0 && formattedContents[formattedContents.length - 1].role === item.role) {
          formattedContents[formattedContents.length - 1].parts[0].text += '\n' + item.parts[0].text;
        } else {
          formattedContents.push({
            role: item.role,
            parts: [{ text: item.parts[0].text }],
          });
        }
      }

      // Candidate models in prioritized order for fastest, reliable responses
      const candidateModels = [
        'gemini-3.1-flash-lite',
        'gemini-flash-latest',
        'gemini-3.8-flash',
        'gemini-3.6-flash',
      ];
      let replyText = '';
      let lastError: any = null;

      for (const modelName of candidateModels) {
        const start = Date.now();
        try {
          console.log(`[Chatbot] Requesting model ${modelName}...`);
          const response = await ai.models.generateContent({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction,
              temperature: 0.7,
            },
          });
          if (response.text) {
            replyText = response.text;
            console.log(`[Chatbot] Model ${modelName} responded in ${Date.now() - start}ms`);
            break;
          }
        } catch (mErr: any) {
          console.warn(`[Chatbot] Model ${modelName} error in ${Date.now() - start}ms:`, mErr?.message || mErr);
          lastError = mErr;
        }
      }

      if (!replyText) {
        if (lastError) {
          throw lastError;
        }
        replyText = 'پاسخی از مدل دریافت نشد.';
      }

      // Extract JSON chart block if present
      let cleanReply = replyText;
      let chartData: any = null;

      const jsonMatch = cleanReply.match(/```(?:json)?\s*(\{[\s\S]*?"chart"[\s\S]*?\})\s*```/i) ||
                         cleanReply.match(/(\{[\s\S]*?"chart"\s*:\s*\{[\s\S]*?\}\s*\})/i);

      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[1]);
          if (parsed?.chart && Array.isArray(parsed.chart.data) && parsed.chart.data.length > 0) {
            chartData = {
              type: parsed.chart.type || 'bar',
              title: (parsed.chart.title || 'تحلیل شاخص‌ها').replace(/\*\*/g, ''),
              unit: parsed.chart.unit || 'شاخص',
              data: parsed.chart.data.map((d: any) => ({
                name: String(d.name || d.label || '').replace(/\*\*/g, ''),
                value: typeof d.value === 'number' ? d.value : Number(d.value) || 0,
              })),
            };
            cleanReply = cleanReply.replace(jsonMatch[0], '').trim();
          }
        } catch (pErr) {
          console.warn('Could not parse embedded chart JSON:', pErr);
        }
      }

      // Contextual chart fallback if model did not return chart
      const lastUserMessage = (Array.isArray(messages) && messages.length > 0
        ? messages[messages.length - 1]?.text
        : message) || '';

      if (!chartData) {
        chartData = getContextualChart(lastUserMessage);
      }

      // Ensure absolutely no bold syntax in reply text
      cleanReply = cleanReply
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/<b>(.*?)<\/b>/gi, '$1')
        .replace(/<strong>(.*?)<\/strong>/gi, '$1')
        .trim();

      return res.json({
        reply: cleanReply,
        chart: chartData,
      });
    } catch (err: any) {
      console.error('Error in /api/chat:', err);
      return res.status(500).json({
        error: 'متأسفانه در دریافت پاسخ مشکلی ایجاد شد. لطفاً دوباره تلاش کنید.',
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
