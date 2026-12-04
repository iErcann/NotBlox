import * as THREE from 'three'
import { Entity } from '@shared/entity/Entity'
import { MeshComponent } from '../component/MeshComponent'
import { RotationComponent } from '@shared/component/RotationComponent'
import { VehicleComponent } from '@shared/component/VehicleComponent'
import { expDampFactor } from '@/game/interpolation'

const DEFAULT_ROT_DAMP_RATE = 72.2 // Equivalent to 0.7 per frame at 60 FPS
const VEHICLE_ROT_DAMP_RATE = 41.6 // Equivalent to 0.5 per frame at 60 FPS
const _targetQuaternion = new THREE.Quaternion()

export class SyncRotationSystem {
  update(entities: Entity[], deltaTimeMs: number) {
    const defaultFactor = expDampFactor(DEFAULT_ROT_DAMP_RATE, deltaTimeMs)
    const vehicleFactor = expDampFactor(VEHICLE_ROT_DAMP_RATE, deltaTimeMs)

    for (const entity of entities) {
      const meshComponent = entity.getComponent(MeshComponent)
      const rotationComponent = entity.getComponent(RotationComponent)
      const vehicleComponent = entity.getComponent(VehicleComponent)

      if (meshComponent && rotationComponent) {
        _targetQuaternion.set(
          rotationComponent.x,
          rotationComponent.y,
          rotationComponent.z,
          rotationComponent.w
        )

        // Interpolate rotation using slerp (spherical linear interpolation)
        meshComponent.mesh.quaternion.slerp(
          _targetQuaternion,
          vehicleComponent ? vehicleFactor : defaultFactor
        )
      }
    }
  }
}
