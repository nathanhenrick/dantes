export async function useViaCep(cep: string) {
  if (!cep) return null
  const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
  if (!res.ok) throw new Error("Erro ao buscar CEP")
  return await res.json()
}