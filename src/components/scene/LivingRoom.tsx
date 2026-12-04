import { Bookshelf } from './Bookshelf';
import { CoffeeTable } from './CoffeeTable';
import { FloorLamp } from './FloorLamp';
import { IndoorPlants } from './IndoorPlants';
import { LivingRoomProps } from './LivingRoomProps';
import { ThemeSwitch } from './ThemeSwitch';

/**
 * Complete stylized claymation living room environment built around the locked
 * developer character centerpiece.
 */
export function LivingRoom() {
  return (
    <group name="LivingRoomEnvironment">
      <LivingRoomProps />
      <FloorLamp position={[-0.88, 0, -0.44]} />
      <Bookshelf position={[1.08, 0, -0.78]} rotationY={-0.14} />
      <ThemeSwitch position={[1.74, 1.15, -1.138]} />
      <IndoorPlants />
      <CoffeeTable position={[0.46, 0, 0.78]} rotationY={-0.22} />
    </group>
  );
}
