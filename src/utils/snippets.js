/**
 * Generate code snippets from API code spec (method, url, headers, body)
 */
function headerLine(h) {
  const [name, value] = h.split(':').map((s) => s.trim())
  return { name, value }
}

export function getCurlSnippet(code) {
  if (!code?.url) return ''
  const method = (code.method || 'GET').toUpperCase()
  let out = `curl -X ${method} "${code.url}"`
  if (code.headers?.length) {
    code.headers.forEach((h) => {
      const { name, value } = headerLine(h)
      out += ` \\\n  -H "${name}: ${value}"`
    })
  }
  if (code.body && method !== 'GET') {
    const bodyStr = typeof code.body === 'string' ? code.body : JSON.stringify(code.body, null, 2)
    const oneLine = bodyStr.replace(/\n/g, ' ').replace(/\s+/g, ' ')
    out += ` \\\n  -d '${oneLine}'`
  }
  return out
}

export function getJsSnippet(code) {
  if (!code?.url) return ''
  const method = (code.method || 'GET').toUpperCase()
  const headers = {}
  code.headers?.forEach((h) => {
    const { name, value } = headerLine(h)
    headers[name] = value
  })
  const headersStr = JSON.stringify(headers, null, 2).replace(/\n/g, '\n  ')
  if (code.body && method !== 'GET') {
    const bodyStr = JSON.stringify(code.body, null, 2).replace(/\n/g, '\n  ')
    return `fetch("${code.url}", {
  method: "${method}",
  headers: ${headersStr},
  body: JSON.stringify({
  ${bodyStr}
  })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));`
  }
  return `fetch("${code.url}", {
  method: "${method}",
  headers: ${headersStr}
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));`
}

export function getPythonSnippet(code) {
  if (!code?.url) return ''
  const method = (code.method || 'GET').toUpperCase()
  const headers = {}
  code.headers?.forEach((h) => {
    const { name, value } = headerLine(h)
    headers[name] = value
  })
  const headersStr = JSON.stringify(headers)
  if (code.body && method !== 'GET') {
    return `import requests
import json

url = "${code.url}"
headers = ${headersStr}
payload = ${typeof code.body === 'object' ? JSON.stringify(code.body) : `"${code.body}"`}

response = requests.${method.toLowerCase()}(url, headers=headers, json=payload)
print(response.json())`
  }
  return `import requests

url = "${code.url}"
headers = ${headersStr}

response = requests.${method.toLowerCase()}(url, headers=headers)
print(response.json())`
}

export function getCSharpSnippet(code) {
  if (!code?.url) return ''
  const method = (code.method || 'GET').toUpperCase()
  const headerLines = code.headers?.map((h) => {
    const { name, value } = headerLine(h)
    return `client.DefaultRequestHeaders.Add("${name}", "${value}");`
  }).join('\n')
  const hasBody = code.body && method !== 'GET'
  const bodyJson = hasBody ? (typeof code.body === 'string' ? code.body : JSON.stringify(code.body)) : ''
  const escaped = bodyJson.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')
  if (hasBody) {
    return `using var client = new HttpClient();
${headerLines}
var json = "${escaped}";
var content = new StringContent(json, Encoding.UTF8, "application/json");
var response = await client.PostAsync("${code.url}", content);
var result = await response.Content.ReadAsStringAsync();
Console.WriteLine(result);`
  }
  return `using var client = new HttpClient();
${headerLines}
var response = await client.GetAsync("${code.url}");
var result = await response.Content.ReadAsStringAsync();
Console.WriteLine(result);`
}
