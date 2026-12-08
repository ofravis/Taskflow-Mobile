import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');

  function alterarEmail(texto) {
    setEmail(texto);
    if (erro) setErro('');
  }

  function alterarSenha(texto) {
    setSenha(texto);
    if (erro) setErro('');
  }

  function entrar() {
    if (!email.trim() || !senha) {
      setErro('Preencha o e-mail e a senha.');
      return;
    }

    setErro('');
    console.log('Entrando com', email);
  }

  const camposPreenchidos = email.trim() && senha;

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
        <View style={styles.cabecalho}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.titulo}>TaskFlow</Text>
          <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>
        </View>

        <View style={styles.formulario}>
          <View style={styles.campo}>
            <Text style={styles.rotulo}>E-mail</Text>
            <TextInput
              value={email}
              onChangeText={alterarEmail}
              placeholder="seu@email.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={styles.input}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.rotulo}>Senha</Text>
            <View style={styles.linhaSenha}>
              <TextInput
                value={senha}
                onChangeText={alterarSenha}
                placeholder="Digite sua senha"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                autoComplete="password"
                style={styles.inputSenha}
              />
              <Pressable
                onPress={() => setMostrarSenha((visivel) => !visivel)}
                accessibilityRole="button"
                accessibilityLabel={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                style={styles.botaoMostrar}
              >
                <Text style={styles.textoMostrar}>
                  {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                </Text>
              </Pressable>
            </View>
          </View>

          {erro ? (
            <Text style={styles.erro} accessibilityRole="alert">
              {erro}
            </Text>
          ) : null}

          <Pressable
            onPress={entrar}
            accessibilityRole="button"
            accessibilityLabel="Entrar"
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressionado,
              !camposPreenchidos && styles.botaoDesabilitado,
            ]}
          >
            <Text style={styles.textoBotao}>Entrar</Text>
          </Pressable>

          <Pressable
            onPress={() => console.log('Esqueci minha senha')}
            accessibilityRole="button"
            style={styles.esqueciSenha}
          >
            <Text style={styles.textoEsqueciSenha}>Esqueci minha senha</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 96,
    height: 96,
    marginBottom: 12,
  },
  titulo: {
    color: '#1B5E9A',
    fontSize: 32,
    fontWeight: '700',
  },
  subtitulo: {
    color: '#64748B',
    fontSize: 16,
    marginTop: 6,
  },
  formulario: {
    width: '100%',
  },
  campo: {
    marginBottom: 16,
  },
  rotulo: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    color: '#0F172A',
  },
  linhaSenha: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  inputSenha: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 14,
    color: '#0F172A',
  },
  botaoMostrar: {
    paddingHorizontal: 14,
    height: '100%',
    justifyContent: 'center',
  },
  textoMostrar: {
    color: '#1B5E9A',
    fontSize: 14,
    fontWeight: '600',
  },
  erro: {
    color: '#B91C1C',
    marginBottom: 12,
  },
  botao: {
    height: 52,
    borderRadius: 10,
    backgroundColor: '#1B5E9A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoPressionado: {
    backgroundColor: '#164A7A',
  },
  botaoDesabilitado: {
    opacity: 0.55,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  esqueciSenha: {
    alignItems: 'center',
    marginTop: 18,
  },
  textoEsqueciSenha: {
    color: '#1B5E9A',
    fontSize: 14,
    fontWeight: '600',
  },
});