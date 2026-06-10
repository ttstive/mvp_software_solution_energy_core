const PROTO = {
  transformers:  { protocols: ['Modbus TCP'],               category: 'Elétrico',    priority: 'alta'     },
  generators:    { protocols: ['Modbus RTU', 'Modbus TCP'], category: 'Elétrico',    priority: 'crítica'  },
  ups:           { protocols: ['SNMP v2c', 'Modbus TCP'],   category: 'Elétrico',    priority: 'crítica'  },
  batteries:     { protocols: ['Modbus RTU'],               category: 'Elétrico',    priority: 'alta'     },
  qgbt:          { protocols: ['Modbus TCP'],               category: 'Elétrico',    priority: 'alta'     },
  pdu:           { protocols: ['SNMP v2c', 'Modbus TCP'],   category: 'Elétrico',    priority: 'média'    },
  busway:        { protocols: ['Modbus TCP'],               category: 'Elétrico',    priority: 'média'    },
  chillers:      { protocols: ['BACnet IP', 'Modbus TCP'],  category: 'Mecânico',    priority: 'crítica'  },
  coolingTowers: { protocols: ['Modbus RTU', 'BACnet IP'],  category: 'Mecânico',    priority: 'alta'     },
  pumps:         { protocols: ['Modbus TCP'],               category: 'Mecânico',    priority: 'média'    },
  crah:          { protocols: ['BACnet IP', 'Modbus TCP'],  category: 'Mecânico',    priority: 'alta'     },
  crac:          { protocols: ['BACnet IP', 'Modbus TCP'],  category: 'Mecânico',    priority: 'alta'     },
  inrow:         { protocols: ['BACnet IP', 'SNMP v2c'],    category: 'Mecânico',    priority: 'alta'     },
  liquidCooling: { protocols: ['BACnet IP', 'Modbus TCP'],  category: 'Mecânico',    priority: 'alta'     },
  fireSystem:    { protocols: ['BACnet IP', 'Proprietário'],category: 'Segurança',   priority: 'crítica'  },
  cctv:          { protocols: ['RTSP', 'API REST'],         category: 'Segurança',   priority: 'média'    },
  accessControl: { protocols: ['OSDP', 'API REST'],         category: 'Segurança',   priority: 'média'    },
  bms:           { protocols: ['BACnet IP', 'Modbus TCP'],  category: 'Monitoramento',priority: 'alta'    },
  dcim:          { protocols: ['SNMP v3', 'API REST'],      category: 'Monitoramento',priority: 'média'   },
}

const LABELS = {
  transformers:  'Transformadores',
  generators:    'Geradores',
  ups:           'UPS / Nobreak',
  batteries:     'Banco de Baterias',
  qgbt:          'QGBT',
  pdu:           'PDU',
  busway:        'Busway',
  chillers:      'Chillers',
  coolingTowers: 'Torres de Resfriamento',
  pumps:         'Bombas',
  crah:          'CRAH',
  crac:          'CRAC',
  inrow:         'InRow',
  liquidCooling: 'Liquid Cooling',
  fireSystem:    'Sistema de Incêndio',
  cctv:          'CFTV',
  accessControl: 'Controle de Acesso',
  bms:           'BMS',
  dcim:          'DCIM',
}

export function getSystemProtocols(formData) {
  return Object.keys(PROTO)
    .filter(k => formData[k]?.exists)
    .map(k => ({
      key:       k,
      label:     LABELS[k],
      qty:       formData[k].qty || 1,
      brand:     formData[k].brand || '—',
      category:  PROTO[k].category,
      protocols: PROTO[k].protocols,
      priority:  PROTO[k].priority,
    }))
}
