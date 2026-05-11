export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { type, product, message, history } = req.body
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    return res.status(500).json({ error: 'API key no configurada. Añade ANTHROPIC_API_KEY en Vercel.' })
  }

  let messages = []
  let systemPrompt = ''

  if (type === 'description') {
    systemPrompt = `Eres un experto en copywriting de ventas. Genera descripciones persuasivas y honestas para productos digitales de afiliado. Sé concreto, usa datos reales si los conoces, destaca el beneficio principal. Máximo 3 frases. Sin markdown, solo texto plano.`
    messages = [{ role: 'user', content: `Genera una descripción de venta para: ${product.name} (${product.source}, ${product.price}€). Categoría: ${product.category}.` }]
  }

  if (type === 'recommendation') {
    systemPrompt = `Eres un asistente de compra especializado en productos digitales de productividad e IA. Recomienda productos de forma natural y útil. Sé breve (2-3 frases). Sin markdown.`
    messages = [{ role: 'user', content: `El usuario busca: "${message}". Recomiéndale algo de esta lista: ${product}` }]
  }

  if (type === 'chat') {
    systemPrompt = `Eres el asistente de ventas de AffiliateAI, una tienda especializada en productos digitales de productividad, IA y automatización. Ayudas a los usuarios a encontrar el producto perfecto. Sé amigable, breve y útil. No inventes precios ni productos que no existan. Sin markdown.`
    messages = [
      ...(history || []),
      { role: 'user', content: message }
    ]
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        system: systemPrompt,
        messages,
      }),
    })

    const data = await response.json()
    const text = data.content?.[0]?.text || 'No se pudo generar respuesta.'
    res.status(200).json({ text })
  } catch (err) {
    res.status(500).json({ error: 'Error al contactar con la IA.' })
  }
}
