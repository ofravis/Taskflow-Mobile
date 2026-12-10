// no import do 'react-native', acrescentem:

ActivityIndicator,

// abaixo do import do SafeAreaView:

import api, { mensagensDeErro } from '../api';

import { useAuth } from '../contextos/AuthContext';

// primeira linha dentro da função Login:

const { login } = useAuth();

// junto com os outros estados:

const [carregando, setCarregando] = useState(false);

async function entrar() {

if (email.trim() === '' || senha === '') {

setErro('Preencha o e-mail e a senha.');

return;

}

setErro('');

setCarregando(true);

try {

const resposta = await api.post('/auth/login', {

email: email.trim(),

senha,

});

const { token, usuario } = resposta.data;

await login(usuario, token);

} catch (e) {

setErro(mensagensDeErro(e).join('\n'));

} finally {

setCarregando(false);

}

}


<Pressable

onPress={entrar}

disabled={carregando}

accessibilityRole="button"

style={({ pressed }) => [

styles.botao,

pressed && styles.botaoPressionado,

]}

>

{carregando ? (

<ActivityIndicator color="#FFFFFF" />

) : (

<Text style={styles.textoBotao}>Entrar</Text>

)}

</Pressable>