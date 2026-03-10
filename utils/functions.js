import * as THREE from '../libs/three/index.js'

import * as COLORS from './colors.js'

export const createPlane = (width = +1.0, height = +1.0) => {
  const geometry = new THREE.PlaneGeometry(+width, +height)
  const material = new THREE.MeshBasicMaterial({ color: COLORS.WHITE_1, side: THREE.DoubleSide })
  const plane = new THREE.Mesh(geometry, material)
  return plane
}

export const createSphere = (radius = +1.0, segments = 5) => {
  const geometry = new THREE.SphereGeometry(radius, 2 ** segments, 2 ** (segments - 1))
  const material = new THREE.MeshBasicMaterial({ color: COLORS.WHITE_1 })
  const sphere = new THREE.Mesh(geometry, material)
  return sphere
}

export const radian = (r) => r * (Math.PI / 180)

export const uuid = () => Date.now().toString() + (Math.floor((10 ** 20 * Math.random()).toString().length))

export const qrcode = (data = window.location.toString(), size = '150x150') => `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${data}`

export const steps = { '-1': 'comming soon', '0': 'alpha', '1': 'beta', '2': 'staging' }

export const stepName = (step, prefix = '', suffix = '') => (step in steps) ? (prefix + steps[step] + suffix) : ''
