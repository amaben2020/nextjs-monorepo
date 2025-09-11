import { Code, Button, AuthProvider } from '@repo/ui';
import PokemonList from '@repo/ui/Pokemon/PokemonList';

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Button appName="Hey">Hey</Button>
      <Code>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam nobis
        libero id assumenda? At nulla vero ullam aspernatur repudiandae ipsum
        similique. Neque vitae nam earum cum fuga assumenda at dicta.
      </Code>

      <AuthProvider>
        <div>Auth Provider</div>
      </AuthProvider>

      <PokemonList />
    </div>
  );
}
