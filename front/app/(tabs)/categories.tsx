import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';

import { BotaoMais, Cabecalho, estilos, Tela } from '@/components/ui';
import { cores } from '@/constants/cores';
import { useAuth } from '@/contexts/AuthContext';
import { useDados } from '@/contexts/DadosContext';
import { useExcluirCategoria } from '@/hooks/useExcluirCategoria';

export default function Categories() {
  const { sair } = useAuth();
  const { categorias } = useDados();
  const excluir = useExcluirCategoria();

  return (
    <Tela nasAbas>
      <Cabecalho titulo="Categorias" acao="Sair" onAcao={sair} />
      <FlatList
        data={categorias}
        keyExtractor={(c) => String(c.id)}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhuma categoria cadastrada</Text>}
        renderItem={({ item }) => (
          <View style={estilos.cartao}>
            <Text style={{ flex: 1, color: cores.texto }}>{item.nome}</Text>
            <Pressable
              hitSlop={10}
              onPress={() =>
                router.push({ pathname: '/categories/[id]', params: { id: String(item.id) } })
              }>
              <Text style={estilos.link}>Editar</Text>
            </Pressable>
            <Pressable hitSlop={10} onPress={() => excluir(item.id)}>
              <Text style={{ color: cores.erro }}>Excluir</Text>
            </Pressable>
          </View>
        )}
      />
      <BotaoMais rotulo="Nova categoria" onPress={() => router.push('/categories/new')} />
    </Tela>
  );
}
