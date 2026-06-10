export function generateSimulatedData(formData) {
  const totalPower = parseFloat(formData.totalPower) || 500
  const racks      = parseInt(formData.racks) || 20

  const loadPct    = 72 + Math.random() * 12
  const currentLoad = Math.round(totalPower * loadPct / 100)
  const pue         = calcPUE(formData)
  const redundancy  = calcRedundancy(formData)

  return {
    summary: {
      totalPower,
      currentLoad,
      loadPercent:       Math.round(loadPct),
      availableCapacity: Math.round(totalPower - currentLoad),
      pue,
      redundancy,
      racks,
      avgTemp:   parseFloat((22 + Math.random() * 3).toFixed(1)),
      uptime:    parseFloat((99.91 + Math.random() * 0.08).toFixed(3)),
      powerFactor: parseFloat((0.92 + Math.random() * 0.06).toFixed(2)),
    },
    charts: {
      energyData: genEnergyTS(30, currentLoad, totalPower),
      tempData:   genTempTS(30),
      upsData:    genUPSTS(30, loadPct),
    },
    alarms: genAlarms(formData),
  }
}

function calcPUE(f) {
  let pue = 1.85
  if (f.chillers?.exists)      pue -= 0.20
  if (f.inrow?.exists)         pue -= 0.15
  if (f.liquidCooling?.exists) pue -= 0.28
  if (f.crah?.exists)          pue -= 0.10
  if (f.crac?.exists)          pue -= 0.08
  pue = Math.max(pue, 1.18)
  pue += (Math.random() - 0.5) * 0.06
  return parseFloat(pue.toFixed(2))
}

function calcRedundancy(f) {
  const upsQty = f.ups?.qty || 0
  const genQty = f.generators?.qty || 0
  if (upsQty >= 2 && genQty >= 2) return '2N'
  if (upsQty >= 2 || genQty >= 2) return 'N+1'
  return 'N'
}

function genEnergyTS(days, baseLoad, totalPower) {
  const data = []
  const now  = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d   = new Date(now)
    d.setDate(d.getDate() - i)
    const wkd = d.getDay() === 0 || d.getDay() === 6
    const mul = wkd ? 0.84 : 1.0
    data.push({
      date:     d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      carga:    Math.round(baseLoad * mul * (0.94 + Math.random() * 0.12)),
      capacidade: totalPower,
    })
  }
  return data
}

function genTempTS(days) {
  const data = []
  const now  = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    data.push({
      date:    d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      insuflamento: parseFloat((15 + Math.random() * 3).toFixed(1)),
      retorno:      parseFloat((26 + Math.random() * 4).toFixed(1)),
    })
  }
  return data
}

function genUPSTS(days, basePct) {
  const data = []
  const now  = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    data.push({
      date:      d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      carga:     Math.round(basePct * (0.88 + Math.random() * 0.22)),
      autonomia: 8 + Math.round(Math.random() * 7),
    })
  }
  return data
}

function genAlarms(f) {
  const now = new Date()
  const candidates = [
    {
      cond: true,
      sev: 'info', sys: 'Sistema',
      msg: 'Coleta iniciada — todos os ativos respondendo ao polling.',
      offset: 20 * 60 * 1000,
    },
    {
      cond: f.ups?.exists,
      sev: 'warning', sys: 'UPS',
      msg: 'UPS-01: Temperatura de baterias elevada (33 °C). Verificar ventilação.',
      offset: 2.1 * 3600 * 1000,
    },
    {
      cond: f.pdu?.exists,
      sev: 'critical', sys: 'PDU',
      msg: 'PDU-03: Fase B com carga em 87 % da capacidade nominal.',
      offset: 0.4 * 3600 * 1000,
    },
    {
      cond: f.generators?.exists,
      sev: 'info', sys: 'Gerador',
      msg: 'GER-01: Teste semanal automático concluído com sucesso.',
      offset: 5.5 * 3600 * 1000,
    },
    {
      cond: f.chillers?.exists,
      sev: 'warning', sys: 'Chiller',
      msg: 'CHI-01: Pressão do fluido refrigerante abaixo do nominal (±8 %).',
      offset: 8.2 * 3600 * 1000,
    },
    {
      cond: f.crah?.exists || f.crac?.exists,
      sev: 'info', sys: 'CRAH',
      msg: 'CRAH-02: Filtros com 78 % de vida útil consumida. Troca recomendada em 15 dias.',
      offset: 24 * 3600 * 1000,
    },
    {
      cond: f.bms?.exists,
      sev: 'info', sys: 'BMS',
      msg: 'BMS: Integração BACnet/IP estabelecida. 42 pontos mapeados.',
      offset: 30 * 60 * 1000,
    },
    {
      cond: f.batteries?.exists,
      sev: 'warning', sys: 'Baterias',
      msg: 'BAT-02: Grupo 2 apresenta queda de capacidade estimada (91 %). Recomenda-se teste de descarga.',
      offset: 3.0 * 3600 * 1000,
    },
  ]

  return candidates
    .filter((c, i) => c.cond)
    .map((c, i) => {
      const t = new Date(now - c.offset)
      return {
        id:           i + 1,
        severity:     c.sev,
        system:       c.sys,
        message:      c.msg,
        time:         t.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        date:         t.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        acknowledged: c.sev === 'info',
      }
    })
}
