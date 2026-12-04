import * as THREE from 'three'
import { Entity } from '@shared/entity/Entity'
import { config } from '@shared/network/config'
import { MeshComponent } from '../component/MeshComponent'
import { PositionComponent } from '@shared/component/PositionComponent'
import { VehicleComponent } from '@shared/component/VehicleComponent'
import { expDampFactor } from '@/game/interpolation'

const VEHICLE_POS_DAMP_RATE = 6.32 // Equivalent to 0.1 per frame at 60 FPS
const _targetPosition = new THREE.Vector3()

export class SyncPositionSystem {
  update(entities: Entity[], deltaTimeMs: number) {
    const defaultFactor = expDampFactor(config.SERVER_TICKRATE * 0.55, deltaTimeMs)
    const vehicleFactor = expDampFactor(VEHICLE_POS_DAMP_RATE, deltaTimeMs)

    for (const entity of entities) {
      const meshComponent = entity.getComponent(MeshComponent)
      const positionComponent = entity.getComponent(PositionComponent)
      const vehicleComponent = entity.getComponent(VehicleComponent)
      if (meshComponent && positionComponent) {
        _targetPosition.set(positionComponent.x, positionComponent.y, positionComponent.z)
        // Smooth vehicle more than other entities
        meshComponent.mesh.position.lerp(
          _targetPosition,
          vehicleComponent ? vehicleFactor : defaultFactor
        )
      }
    }
  }
}
