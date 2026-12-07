import { ListedModifier } from "../Types/CharactersTraits/Modifier";

const _ModifiersList: ListedModifier[] = [
	{
		id: 10001,
		name: "Acurado",
		extra: true,
		flat: true,
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com este extra é especialmente acurado; você ganha +2 por graduação de Acurado nos testes de ataque feitos com ele. O nível de poder limita o bônus de ataque máximo ganho com qualquer efeito.</p>`,
		descriptionElement: <>
		<p>Um efeito com este extra é especialmente acurado; você ganha +2 por graduação de Acurado nos testes de ataque feitos com ele. O nível de poder limita o bônus de ataque máximo ganho com qualquer efeito.</p>
		</>,
	},
	{
		id: 10002,
		name: "Afeta Corpóreo",
		extra: true,
		flat: true,
		rank: 1,
		ranked: true,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um ser intangível pode usar um efeito com este extra no mundo corpóreo (veja o efeito Intangibilidade). Quando um efeito é usado contra um alvo corpóreo, a graduação do efeito é igual à graduação deste extra, até um máximo igual à graduação total do efeito. Personagens com graduações baixas de Intangibilidade, como 1 a 3, não precisam deste extra para que seus efeitos funcionem no mundo físico, embora possam aplicá-lo à sua graduação de Força para poder exercer Força quando Intangíveis.</p>`,
		descriptionElement: <>
		<p>Um ser intangível pode usar um efeito com este extra no mundo corpóreo (veja o efeito Intangibilidade). Quando um efeito é usado contra um alvo corpóreo, a graduação do efeito é igual à graduação deste extra, até um máximo igual à graduação total do efeito. Personagens com graduações baixas de Intangibilidade, como 1 a 3, não precisam deste extra para que seus efeitos funcionem no mundo físico, embora possam aplicá-lo à sua graduação de Força para poder exercer Força quando Intangíveis.</p>
		</>,
	},
	{
		id: 10003,
		name: "Afeta Intangível",
		extra: true,
		flat: true,
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com este extra funciona contra alvos intangíveis, além de ter seus efeitos normais contra alvos corpóreos. Com 1 graduação, o efeito funciona à metade de sua graduação normal contra alvos intangíveis (arredondado para baixo); com 2 graduações, funciona à sua graduação total contra eles.</p>`,
		descriptionElement: <>
		<p>Um efeito com este extra funciona contra alvos intangíveis, além de ter seus efeitos normais contra alvos corpóreos. Com 1 graduação, o efeito funciona à metade de sua graduação normal contra alvos intangíveis (arredondado para baixo); com 2 graduações, funciona à sua graduação total contra eles.</p>
		</>,
	},
	{
		id: 10004,
		name: "Afeta Apenas Objetos",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador permite que efeitos normalmente resistidos por Fortitude funcionem em objetos não vivos (sem Vigor). No geral, este extra se aplica a efeitos como Cura ou Enfraquecer, permitindo que eles afetem objetos da mesma forma que afetam criaturas vivas. Caso o efeito Afete Apenas Objetos, funcionando em objetos mas não em criaturas vivas, tem um modificador geral de +0.</p>
		<p>Objetos não fazem testes de salvamento; o efeito funciona no objeto alvo com seu grau máximo de sucesso. De acordo com o mestre, alguém segurando, carregando ou vestindo um objeto pode fazer um teste de salvamento de Esquiva contra o efeito, representando a retirada do objeto da linha de efeito no último momento.</p>`,
		descriptionElement: <>
		<p>Este modificador permite que efeitos normalmente resistidos por Fortitude funcionem em objetos não vivos (sem Vigor). No geral, este extra se aplica a efeitos como Cura ou Enfraquecer, permitindo que eles afetem objetos da mesma forma que afetam criaturas vivas. Caso o efeito Afete Apenas Objetos, funcionando em objetos mas não em criaturas vivas, tem um modificador geral de +0.</p>
		<p>Objetos não fazem testes de salvamento; o efeito funciona no objeto alvo com seu grau máximo de sucesso. De acordo com o mestre, alguém segurando, carregando ou vestindo um objeto pode fazer um teste de salvamento de Esquiva contra o efeito, representando a retirada do objeto da linha de efeito no último momento.</p>
		</>,
	},
	{
		id: 10005,
		name: "Afeta Objetos",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador permite que efeitos normalmente resistidos por Fortitude funcionem em objetos não vivos (sem Vigor). No geral, este extra se aplica a efeitos como Cura ou Enfraquecer, permitindo que eles afetem objetos da mesma forma que afetam criaturas vivas. Caso o efeito Afete Apenas Objetos, funcionando em objetos mas não em criaturas vivas, tem um modificador geral de +0.</p>
		<p>Objetos não fazem testes de salvamento; o efeito funciona no objeto alvo com seu grau máximo de sucesso. De acordo com o mestre, alguém segurando, carregando ou vestindo um objeto pode fazer um teste de salvamento de Esquiva contra o efeito, representando a retirada do objeto da linha de efeito no último momento.</p>`,
		descriptionElement: <>
			<p>Este modificador permite que efeitos normalmente resistidos por Fortitude funcionem em objetos não vivos (sem Vigor). No geral, este extra se aplica a efeitos como Cura ou Enfraquecer, permitindo que eles afetem objetos da mesma forma que afetam criaturas vivas. Caso o efeito Afete Apenas Objetos, funcionando em objetos mas não em criaturas vivas, tem um modificador geral de +0.</p>
			<p>Objetos não fazem testes de salvamento; o efeito funciona no objeto alvo com seu grau máximo de sucesso. De acordo com o mestre, alguém segurando, carregando ou vestindo um objeto pode fazer um teste de salvamento de Esquiva contra o efeito, representando a retirada do objeto da linha de efeito no último momento.</p>
		</>
	},
	{
		id: 10006,
		name: "Afeta Apenas Outros",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `	<p>Este extra permite que você conceda a outra pessoa o uso de um efeito pessoal. Você deve tocar o alvo como uma ação padrão, e ele tem controle do uso do efeito, embora você possa tomá-lo de volta quando desejar, como uma ação livre. Caso você seja incapaz de manter o efeito, ele deixa de funcionar, mesmo que outra pessoa o esteja usando. Tanto você quanto seu(s) alvo(s) podem usar o efeito simultaneamente.</p>
		<p>Caso o efeito Afeta Outros Apenas, mas não você, tem um modificador geral de +0 (próximo Modificador).</p>`,
		descriptionElement: <>
			<p>Este extra permite que você conceda a outra pessoa o uso de um efeito pessoal. Você deve tocar o alvo como uma ação padrão, e ele tem controle do uso do efeito, embora você possa tomá-lo de volta quando desejar, como uma ação livre. Caso você seja incapaz de manter o efeito, ele deixa de funcionar, mesmo que outra pessoa o esteja usando. Tanto você quanto seu(s) alvo(s) podem usar o efeito simultaneamente.</p>
			<p>Caso o efeito Afeta Outros Apenas, mas não você, tem um modificador geral de +0 (próximo Modificador).</p>
		</>
	},
	{
		id: 10007,
		name: "Afeta Outros",
		extra: true,
		flat: false,
		ranked: false, 
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este extra permite que você conceda a outra pessoa o uso de um efeito pessoal. Você deve tocar o alvo como uma ação padrão, e ele tem controle do uso do efeito, embora você possa tomá-lo de volta quando desejar, como uma ação livre. Caso você seja incapaz de manter o efeito, ele deixa de funcionar, mesmo que outra pessoa o esteja usando. Tanto você quanto seu(s) alvo(s) podem usar o efeito simultaneamente.</p>
		<p>Caso o efeito Afeta Outros Apenas, mas não você, tem um modificador geral de +0.</p>`,
		descriptionElement: <>
			<p>Este extra permite que você conceda a outra pessoa o uso de um efeito pessoal. Você deve tocar o alvo como uma ação padrão, e ele tem controle do uso do efeito, embora você possa tomá-lo de volta quando desejar, como uma ação livre. Caso você seja incapaz de manter o efeito, ele deixa de funcionar, mesmo que outra pessoa o esteja usando. Tanto você quanto seu(s) alvo(s) podem usar o efeito simultaneamente.</p>
			<p>Caso o efeito Afeta Outros Apenas, mas não você, tem um modificador geral de +0.</p>
		</>
	},
	{
		id: 10008,
		name: "Alcance",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sempre que você aplicar este modificador a um efeito de alcance perto, estende seu alcance em 1,5 metros. Isso pode representar um efeito de curto alcance, como um chicote, lança ou arma semelhante.</p>`,
		descriptionElement: <>
			<p>Sempre que você aplicar este modificador a um efeito de alcance perto, estende seu alcance em 1,5 metros. Isso pode representar um efeito de curto alcance, como um chicote, lança ou arma semelhante.</p>
		</>
	},
	{
		id: 10009,
		name: "Alcance Estendido",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador estende a distância de um efeito à distância. Cada graduação de Alcance Estendido dobra todas as categorias de alcance de um efeito. Então, 1 graduação tem alcance curto de (graduação x 15 metros), alcance médio de (graduação x 30 metros) e alcance longo de (graduação x 60 metros). Cada graduação adicional dobra o alcance mais uma vez. O mestre define o limite máximo de Alcance Estendido que um efeito pode ter; como regra geral, efeitos usados na superfície do planeta estão limitados pela distância do horizonte (além do qual a curvatura do planeta faz com que seja impossível ver qualquer coisa para mirá-los). Na Terra ao nível do mar, isso é mais ou menos 6 km (graduação de distância 10).</p>`,
		descriptionElement: <>
			<p>Este modificador estende a distância de um efeito à distância. Cada graduação de Alcance Estendido dobra todas as categorias de alcance de um efeito. Então, 1 graduação tem alcance curto de (graduação x 15 metros), alcance médio de (graduação x 30 metros) e alcance longo de (graduação x 60 metros). Cada graduação adicional dobra o alcance mais uma vez. O mestre define o limite máximo de Alcance Estendido que um efeito pode ter; como regra geral, efeitos usados na superfície do planeta estão limitados pela distância do horizonte (além do qual a curvatura do planeta faz com que seja impossível ver qualquer coisa para mirá-los). Na Terra ao nível do mar, isso é mais ou menos 6 km (graduação de distância 10).</p>
		</>
	},
	{
		id: 10010,
		name: "Área",
		extra: true,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este extra permite que um efeito que normalmente funciona em um único alvo afete uma área. Não é necessário nenhum teste de ataque; o efeito simplesmente preenche a área designada, baseado no tipo de modificador. Alvos em potencial na área pode fazer um teste de salvamento de Esquiva (CD 10 + graduação do efeito) para evitar parte do efeito (representando abaixar-se para obter cobertura, sair do caminho, e assim por diante). Um teste de salvamento bem-sucedido reduz o efeito Área para a metade de sua graduação normal contra o alvo (arredondado para baixo, mínimo 1 graduação).</p>
		<h2>Forma</h2>
		<p>Escolha uma das opções a seguir.</p>
		<ul>
			<li><b>Cone:</b> o efeito preenche um cone com comprimento, largura e altura de 15 metros (graduação de distância 1), espalhando-se a partir do ponto inicial do efeito. Cones no nível da superfície têm sua altura final diminuída pela metade.</li>
			<li><b>Cilindro:</b> o efeito preenche um cilindro de 8 metros de raio e de altura (graduação de distância 0).</li>
			<li><b>Explosão:</b> o efeito preenche uma esfera com 8 metros de raio (graduação de distância 0). Explosões na superfície (como no chão) criam hemisférios de 8 metros de raio e de altura.</li>
			<li><b>Linha:</b> o efeito preenche uma trilha de 1,5 metros de largura e 8 metros de comprimento (graduação de distância 0) em linha reta. Para aumentar largura, compre graduações para isso.</li>
			<li><b>Moldável:</b> o efeito preenche um volume de 1.000 litros, ou 1 m³ (graduação de volume 5), e você pode moldar o volume como quiser, desde que ele permaneça contíguo.</li>
			<li><b>Nuvem:</b> o efeito preenche uma esfera de 4 metros de raio (graduação de distância –1) que permanece na área por uma rodada depois de sua duração expirar (afetando todos os alvos na área normalmente durante a rodada adicional). Nuvens na superfície (como no chão) criam hemisférios de 4 metros de raio e de altura.</li>
			<li><b>Percepção:</b> o efeito funciona sobre qualquer um capaz de perceber o alvo com um sentido específico, escolhido quando você aplica este extra, como um efeito Dependente de Sentido (veja o modificador Dependente de Sentido). Os alvos podem fazer um teste de Esquiva, como sempre, mas se o teste for bem-sucedido, não sofrem efeito nenhum (em vez da metade). Camuflagem que proteja um alvo de perceber o efeito também o bloqueia. Este modificador inclui a falha Dependente de Sentido (veja Falhas), então ela não pode ser aplicada de novo. Caso seja aplicado a um efeito já Dependente de Sentido, custa 2 pontos por graduação em vez de apenas 1.</li>
		</ul>
		<p>Cada aumento de +1 no custo por graduação aumenta a graduação de distância da área em 1. Assim, uma Área de Explosão com custo de +2 por graduação tem um raio de 15 metros (graduação de distância 1), um raio de 30 metros tem custo +3 por graduação (graduação de distância 2) e assim por diante.</p>`,
		descriptionElement: <>
		<p>Este extra permite que um efeito que normalmente funciona em um único alvo afete uma área. Não é necessário nenhum teste de ataque; o efeito simplesmente preenche a área designada, baseado no tipo de modificador. Alvos em potencial na área pode fazer um teste de salvamento de Esquiva (CD 10 + graduação do efeito) para evitar parte do efeito (representando abaixar-se para obter cobertura, sair do caminho, e assim por diante). Um teste de salvamento bem-sucedido reduz o efeito Área para a metade de sua graduação normal contra o alvo (arredondado para baixo, mínimo 1 graduação).</p>
		<h2>Forma</h2>
		<p>Escolha uma das opções a seguir.</p>
		<ul>
			<li><b>Cone:</b> o efeito preenche um cone com comprimento, largura e altura de 15 metros (graduação de distância 1), espalhando-se a partir do ponto inicial do efeito. Cones no nível da superfície têm sua altura final diminuída pela metade.</li>
			<li><b>Cilindro:</b> o efeito preenche um cilindro de 8 metros de raio e de altura (graduação de distância 0).</li>
			<li><b>Explosão:</b> o efeito preenche uma esfera com 8 metros de raio (graduação de distância 0). Explosões na superfície (como no chão) criam hemisférios de 8 metros de raio e de altura.</li>
			<li><b>Linha:</b> o efeito preenche uma trilha de 1,5 metros de largura e 8 metros de comprimento (graduação de distância 0) em linha reta. Para aumentar largura, compre graduações para isso.</li>
			<li><b>Moldável:</b> o efeito preenche um volume de 1.000 litros, ou 1 m³ (graduação de volume 5), e você pode moldar o volume como quiser, desde que ele permaneça contíguo.</li>
			<li><b>Nuvem:</b> o efeito preenche uma esfera de 4 metros de raio (graduação de distância –1) que permanece na área por uma rodada depois de sua duração expirar (afetando todos os alvos na área normalmente durante a rodada adicional). Nuvens na superfície (como no chão) criam hemisférios de 4 metros de raio e de altura.</li>
			<li><b>Percepção:</b> o efeito funciona sobre qualquer um capaz de perceber o alvo com um sentido específico, escolhido quando você aplica este extra, como um efeito Dependente de Sentido (veja o modificador Dependente de Sentido). Os alvos podem fazer um teste de Esquiva, como sempre, mas se o teste for bem-sucedido, não sofrem efeito nenhum (em vez da metade). Camuflagem que proteja um alvo de perceber o efeito também o bloqueia. Este modificador inclui a falha Dependente de Sentido (veja Falhas), então ela não pode ser aplicada de novo. Caso seja aplicado a um efeito já Dependente de Sentido, custa 2 pontos por graduação em vez de apenas 1.</li>
		</ul>
		<p>Cada aumento de +1 no custo por graduação aumenta a graduação de distância da área em 1. Assim, uma Área de Explosão com custo de +2 por graduação tem um raio de 15 metros (graduação de distância 1), um raio de 30 metros tem custo +3 por graduação (graduação de distância 2) e assim por diante.</p>
		</>
	},
	{
		id: 10011,
		name: "Ataque",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `	<p>Este extra se aplica a efeitos de alcance pessoal, transformando-os em efeitos de ataque. Exemplos incluem Encolhimento e Teleporte. Diferente da maioria dos extras, o custo do efeito não muda, mas seu funcionamento sim.</p>
		<p>O efeito não funciona mais em você (então, um Ataque de Teleporte não pode ser usado para teleportar você mesmo, por exemplo). Ele afeta uma criatura de qualquer tamanho ou 25 kg de massa inanimada. O efeito tem alcance perto e exige uma ação padrão e um teste de ataque para tocar o alvo. O alcance pode ser melhorado com o extra À Distância, e a ação exigida, com o extra Ação. O alvo pode fazer um salvamento, determinado quando o efeito é transformado em ataque. No geral, Esquiva ou Vontade são os mais apropriados. Um teste bem-sucedido nega o efeito.</p>
		<p>Você também deve definir uma circunstância relativamente comum que nega um efeito de Ataque por completo, como campos de força ou a habilidade de bloquear teleportes de um Ataque de Teleporte. Você controla o efeito, e o mantém, caso ele tenha duração mais longa que instantânea.</p>
		<p>Caso você deseje ambas versões de um efeito de Ataque, como ser capaz de Teleportar a si mesmo e de Teleportar os outros também como um ataque, pegue os dois como Efeitos Alternativos. Para a habilidade de usar os dois simultaneamente — para teleportar o alvo e a si mesmo ao mesmo tempo, por exemplo — pegue os efeitos como poderes separados.</p>`,
		descriptionElement: <>
			<p>Este extra se aplica a efeitos de alcance pessoal, transformando-os em efeitos de ataque. Exemplos incluem Encolhimento e Teleporte. Diferente da maioria dos extras, o custo do efeito não muda, mas seu funcionamento sim.</p>
			<p>O efeito não funciona mais em você (então, um Ataque de Teleporte não pode ser usado para teleportar você mesmo, por exemplo). Ele afeta uma criatura de qualquer tamanho ou 25 kg de massa inanimada. O efeito tem alcance perto e exige uma ação padrão e um teste de ataque para tocar o alvo. O alcance pode ser melhorado com o extra À Distância, e a ação exigida, com o extra Ação. O alvo pode fazer um salvamento, determinado quando o efeito é transformado em ataque. No geral, Esquiva ou Vontade são os mais apropriados. Um teste bem-sucedido nega o efeito.</p>
			<p>Você também deve definir uma circunstância relativamente comum que nega um efeito de Ataque por completo, como campos de força ou a habilidade de bloquear teleportes de um Ataque de Teleporte. Você controla o efeito, e o mantém, caso ele tenha duração mais longa que instantânea.</p>
			<p>Caso você deseje ambas versões de um efeito de Ataque, como ser capaz de Teleportar a si mesmo e de Teleportar os outros também como um ataque, pegue os dois como Efeitos Alternativos. Para a habilidade de usar os dois simultaneamente — para teleportar o alvo e a si mesmo ao mesmo tempo, por exemplo — pegue os efeitos como poderes separados.</p>
		</>
	},
	{
		id: 10012,
		name: "Aumentar Massa",
		extra: true,
		flat: true, 
		ranked:true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador pode ser aplicado a um efeito que permite que você carregue ou afete uma certa quantidade de massa, normalmente um efeito de movimento como Teleporte ou Viagem Dimensional. Cada graduação deste extra aumenta a graduação de massa que você pode carregar ou mover com o efeito em 1. Aumentar Massa 3 para Teleporte permite que você carregue até 250 kg de massa extra consigo quando se teleporta, por exemplo.</p>`,
		descriptionElement: <>
			<p>Este modificador pode ser aplicado a um efeito que permite que você carregue ou afete uma certa quantidade de massa, normalmente um efeito de movimento como Teleporte ou Viagem Dimensional. Cada graduação deste extra aumenta a graduação de massa que você pode carregar ou mover com o efeito em 1. Aumentar Massa 3 para Teleporte permite que você carregue até 250 kg de massa extra consigo quando se teleporta, por exemplo.</p>
		</>
	},
	{
		id: 10013,
		name: "Característica",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `	<p>O efeito Característica também pode servir de modificador de efeito, em essência adicionando habilidades ou benefícios menores a um efeito básico. Embora listado aqui como um extra, isso é em essência o mesmo que ter Característica Ligada ao efeito básico (veja o modificador Ligado a seguir); a Característica é parte intrínseca do poder geral, em vez de algo separado.</p>
		<p>Da mesma forma que com o efeito Característica, um extra Característica deveria ser significante o suficiente para valer pelo menos 1 ponto de personagem e não ser apenas baseado no descritor do poder. Por exemplo, um efeito de Dano À Distância não precisa de uma Característica para atear fogo; isso é parte do descritor "fogo" e pode ser igualmente vantajoso e problemático. Um efeito de Dano À Distância que "marca" de maneira duradoura seu alvo com uma marca visível e rastreável, por outro lado, é um efeito com uma Característica.</p>`,
		descriptionElement: <>
			<p>O efeito Característica também pode servir de modificador de efeito, em essência adicionando habilidades ou benefícios menores a um efeito básico. Embora listado aqui como um extra, isso é em essência o mesmo que ter Característica Ligada ao efeito básico (veja o modificador Ligado a seguir); a Característica é parte intrínseca do poder geral, em vez de algo separado.</p>
			<p>Da mesma forma que com o efeito Característica, um extra Característica deveria ser significante o suficiente para valer pelo menos 1 ponto de personagem e não ser apenas baseado no descritor do poder. Por exemplo, um efeito de Dano À Distância não precisa de uma Característica para atear fogo; isso é parte do descritor "fogo" e pode ser igualmente vantajoso e problemático. Um efeito de Dano À Distância que "marca" de maneira duradoura seu alvo com uma marca visível e rastreável, por outro lado, é um efeito com uma Característica.</p>
		</>
	},
	{
		id: 10014,
		name: "Contagioso",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos contagiosos funcionam tanto no alvo quanto em qualquer um entrando em contato com o alvo. Novos alvos resistem ao efeito normalmente. Eles também podem se tornar contagiosos, e o efeito dura até que todos os seus traços tenham sido eliminados. Um efeito Contagioso também é eliminado caso sua duração expire. Exemplos de feitos com este extra incluem Aflições "pegajosas" que prendem qualquer um que as toque, efeitos de Enfraquecer baseados em toxinas ou doenças, ou até mesmo um efeito Nulificar que se espalha de uma vítima para outra.</p>`,
		descriptionElement: <>
			<p>Efeitos contagiosos funcionam tanto no alvo quanto em qualquer um entrando em contato com o alvo. Novos alvos resistem ao efeito normalmente. Eles também podem se tornar contagiosos, e o efeito dura até que todos os seus traços tenham sido eliminados. Um efeito Contagioso também é eliminado caso sua duração expire. Exemplos de feitos com este extra incluem Aflições "pegajosas" que prendem qualquer um que as toque, efeitos de Enfraquecer baseados em toxinas ou doenças, ou até mesmo um efeito Nulificar que se espalha de uma vítima para outra.</p>
		</>
	},
	{
		id: 10015,
		name: "Descritor Variável",
		extra: true,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: true,
		exclusive: true,
		description: `<p>Você pode mudar os descritores de um efeito com este modificador, alterando-os como uma ação livre uma vez por rodada. Com 1 graduação, você pode aplicar qualquer descritor de um grupo pequeno de descritores relacionados, como clima, eletromagnético, temperatura, e assim por diante. Com 2 graduações, você pode aplicar qualquer descritor de um grupo amplo, como qualquer descritor de metal, magia ou tecnológico. O mestre decide se determinado descritor é apropriado em conjunção com um efeito específico e este modificador.</p>`,
		descriptionElement: <>
			<p>Você pode mudar os descritores de um efeito com este modificador, alterando-os como uma ação livre uma vez por rodada. Com 1 graduação, você pode aplicar qualquer descritor de um grupo pequeno de descritores relacionados, como clima, eletromagnético, temperatura, e assim por diante. Com 2 graduações, você pode aplicar qualquer descritor de um grupo amplo, como qualquer descritor de metal, magia ou tecnológico. O mestre decide se determinado descritor é apropriado em conjunção com um efeito específico e este modificador.</p>
		</>
	},
	{
		id: 10016,
		name: "Dimensional",
		extra: true,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 3,
		hasTrait: true,
		exclusive: true,
		description: `<p>Este modificador permite que um efeito funcione em alvos em outras dimensões (caso exista alguma na série). Você afeta sua localização aproximada na outra dimensão como se estivesse lá, calculando modificadores de alcance a partir desse ponto. Para muitos efeitos, você pode precisar de um Sentido Remoto Dimensional para mirá-los. Alvos em outras dimensões que você não pode perceber têm camuflagem total contra você. Uma graduação em Dimensional afeta uma única outra dimensão. Duas graduações afetam qualquer dimensão de um grupo relacionado (dimensões místicas, planos demoníacos, etc.). Três graduações afetam qualquer dimensão do cenário.</p>`,
		descriptionElement: <>
			<p>Este modificador permite que um efeito funcione em alvos em outras dimensões (caso exista alguma na série). Você afeta sua localização aproximada na outra dimensão como se estivesse lá, calculando modificadores de alcance a partir desse ponto. Para muitos efeitos, você pode precisar de um Sentido Remoto Dimensional para mirá-los. Alvos em outras dimensões que você não pode perceber têm camuflagem total contra você. Uma graduação em Dimensional afeta uma única outra dimensão. Duas graduações afetam qualquer dimensão de um grupo relacionado (dimensões místicas, planos demoníacos, etc.). Três graduações afetam qualquer dimensão do cenário.</p>
		</>
	},
	{
		id: 10017,
		name: "Distância Aumentada",
		extra: true,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos têm um alcance padrão: pessoal, perto, à distância ou percepção. Veja Alcance em Poderes para detalhes. Este modificador aumenta o alcance de um efeito. Escolha uma das opções a seguir. Aumentar o alcance de um efeito de pessoal para perto exige o extra Afeta Outros ou o extra Ataque. Transformar um efeito perto em um efeito de percepção à distância exige duas aplicações deste extra, para um total de +2 por graduação.</p>
		<ul>
			<li><b>À Distância</b>: aplicado a um efeito perto, este modificador o transforma em um efeito à distância.</li>
			<li><b>Percepção</b>: quando aplicado a um efeito à distância, este modificar aumenta seu alcance para percepção.</li>
		</ul>`,
		descriptionElement: <>
		<p>Efeitos têm um alcance padrão: pessoal, perto, à distância ou percepção. Veja Alcance em Poderes para detalhes. Este modificador aumenta o alcance de um efeito. Escolha uma das opções a seguir. Aumentar o alcance de um efeito de pessoal para perto exige o extra Afeta Outros ou o extra Ataque. Transformar um efeito perto em um efeito de percepção à distância exige duas aplicações deste extra, para um total de +2 por graduação.</p>
		<ul>
			<li><b>À Distância</b>: aplicado a um efeito perto, este modificador o transforma em um efeito à distância.</li>
			<li><b>Percepção</b>: quando aplicado a um efeito à distância, este modificar aumenta seu alcance para percepção.</li>
		</ul>
		</>
	},
	{
		id: 10086,
		name: "Dividido",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Com este modificador, um efeito resistível que funciona em um alvo pode ser dividido entre dois. O atacante escolhe quantas graduações se aplicam a cada alvo. Assim, um efeito com 10 graduações poderia ser dividido em 5/5, 7/3 ou qualquer combinação cuja soma final seja 10. Caso um ataque seja necessário, o atacante faz um, comparando os resultados contra cada alvo.</p>
		<p>Cada graduação adicional deste modificador permite que o poder seja dividido mais uma vez, então 2 graduações permitem que um efeito seja dividido entre três alvos. Um efeito não pode ser dividido para menos de 1 graduação por alvo, e não pode se aplicar mais de uma divisão contra o mesmo alvo.</p>`,
		descriptionElement: <>
			<p>Com este modificador, um efeito resistível que funciona em um alvo pode ser dividido entre dois. O atacante escolhe quantas graduações se aplicam a cada alvo. Assim, um efeito com 10 graduações poderia ser dividido em 5/5, 7/3 ou qualquer combinação cuja soma final seja 10. Caso um ataque seja necessário, o atacante faz um, comparando os resultados contra cada alvo.</p>
			<p>Cada graduação adicional deste modificador permite que o poder seja dividido mais uma vez, então 2 graduações permitem que um efeito seja dividido entre três alvos. Um efeito não pode ser dividido para menos de 1 graduação por alvo, e não pode se aplicar mais de uma divisão contra o mesmo alvo.</p>
		</>
	},
	{
		id: 10018,
		name: "Duração Aumentada",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos têm uma duração padrão: instantâneo, sustentado, contínuo ou permanente. Veja Duração em Poderes para detalhes. Este modificador aumenta a duração de um efeito. Escolha uma das opções abaixo.</p>
		<p>Cada graduação adicional deste modificador permite que o poder seja dividido mais uma vez, então 2 graduações permitem que um efeito seja dividido entre três alvos. Um efeito não pode ser dividido para menos de 1 graduação por alvo, e não pode se aplicar mais de uma divisão contra o mesmo alvo</p>
		<ul>
			<li><b>Concentração</b>: quando aplicado a um efeito instantâneo, este modificador faz com que ele possa ser mantido através de concentração, usando uma ação padrão por turno para isso. Caso o efeito exija um ataque inicial, nenhum outro ataque é necessário para mantê-lo sobre um alvo, mas rodadas posteriores de efeito também não se beneficiam de acertos críticos. O alvo é afetado em cada um dos turnos do usuário, fazendo um salvamento normal (se algum). Uma vez que o usuário pare de se concentrar, o efeito termina e o alvo se recupera normalmente, incluindo testes de salvamento para remover efeitos em andamento.</li>
			<li><b>Contínuo</b>: quando aplicado a um efeito de duração sustentada, este modificador o torna Contínuo.</li>
		</ul>`,
		descriptionElement: <>
			<p>Efeitos têm uma duração padrão: instantâneo, sustentado, contínuo ou permanente. Veja Duração em Poderes para detalhes. Este modificador aumenta a duração de um efeito. Escolha uma das opções abaixo.</p>
			<p>Cada graduação adicional deste modificador permite que o poder seja dividido mais uma vez, então 2 graduações permitem que um efeito seja dividido entre três alvos. Um efeito não pode ser dividido para menos de 1 graduação por alvo, e não pode se aplicar mais de uma divisão contra o mesmo alvo</p>
			<ul>
				<li><b>Concentração</b>: quando aplicado a um efeito instantâneo, este modificador faz com que ele possa ser mantido através de concentração, usando uma ação padrão por turno para isso. Caso o efeito exija um ataque inicial, nenhum outro ataque é necessário para mantê-lo sobre um alvo, mas rodadas posteriores de efeito também não se beneficiam de acertos críticos. O alvo é afetado em cada um dos turnos do usuário, fazendo um salvamento normal (se algum). Uma vez que o usuário pare de se concentrar, o efeito termina e o alvo se recupera normalmente, incluindo testes de salvamento para remover efeitos em andamento.</li>
				<li><b>Contínuo</b>: quando aplicado a um efeito de duração sustentada, este modificador o torna Contínuo.</li>
			</ul>
		</>
	},
	{
		id: 10019,
		name: "Efeito Secundário",
		extra: true,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 3,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com duração instantânea com este modificador afeta o alvo uma vez de imediato (quando o efeito é usado) e então de novo na rodada seguinte, no final do turno do atacante. O alvo pode fazer testes de salvamento normais contra o efeito secundário.</p>
		<p>Os Efeitos Secundários não se somam; então, se você ataca um alvo com seu Efeito Secundário na rodada seguinte a um acerto crítico, ele não afeta o alvo duas vezes; simplesmente atrasa o segundo efeito por mais uma rodada. Você pode atacar o alvo com um efeito diferente, entretanto. Assim, por exemplo, caso você acerte um alvo com um Efeito Secundário de Dano e, na rodada seguinte, acerte com uma Aflição, o alvo sofre tanto o efeito da Aflição quanto do Dano Secundário.</p>
		<p>Em <i>Guia de Bugigangas</i> (Pág. 42) apresenta a possibilidade de aumentar o Efeito Secundário. Como um extra de +2, o efeito continua por mais duas rodadas e, como um extra de +3, ele continua até ser contra-atacado ou o alvo estiver Incapacitado.</p>`,
		descriptionElement: <>
			<p>Um efeito com duração instantânea com este modificador afeta o alvo uma vez de imediato (quando o efeito é usado) e então de novo na rodada seguinte, no final do turno do atacante. O alvo pode fazer testes de salvamento normais contra o efeito secundário.</p>
			<p>Os Efeitos Secundários não se somam; então, se você ataca um alvo com seu Efeito Secundário na rodada seguinte a um acerto crítico, ele não afeta o alvo duas vezes; simplesmente atrasa o segundo efeito por mais uma rodada. Você pode atacar o alvo com um efeito diferente, entretanto. Assim, por exemplo, caso você acerte um alvo com um Efeito Secundário de Dano e, na rodada seguinte, acerte com uma Aflição, o alvo sofre tanto o efeito da Aflição quanto do Dano Secundário.</p>
			<p>Em <i>Guia de Bugigangas</i> (Pág. 42) apresenta a possibilidade de aumentar o Efeito Secundário. Como um extra de +2, o efeito continua por mais duas rodadas e, como um extra de +3, ele continua até ser contra-atacado ou o alvo estiver Incapacitado.</p>
		</>
	},
	{
		id: 10020,
		name: "Engatilhado",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Você pode "setar" que um efeito com duração instantânea com este modificador se ative em circunstâncias específicas, como em resposta a um perigo específico, após um determinado período de tempo, em resposta a um evento específico e assim por diante - escolhido quando você aplica o modificador. Uma vez escolhido, o gatilho não pode ser alterado.</p>
		<p>As circunstâncias devem ser detectáveis por seus sentidos. Você pode adquirir efeitos de Sentidos Limitado e Ligado a Engatilhado, se desejar. Armar o efeito requer a mesma ação que usá-lo normalmente.</p>
		<p>Um efeito Engatilhado em espera pode ser detectado com um teste de Percepção (CD 10 + graduação de efeito) e em alguns casos desarmado com um teste de perícia ou poder bem sucedido (como Prestidigitação, Tecnologia, Nulificar ou outro efeito de neutralização) com uma CD de (10 + graduação de efeito).</p>
		<p>Um efeito Engatilhado funciona por uma vez por graduação neste modificador. Após sua última ativação, ele para de funcionar.</p>
		<p>Você pode aplicar uma graduação adicional de Engatilhado para ter um Gatilho Variável, permitindo que você altere o acionador do efeito cada vez que você setá-lo. Para tal, compre a vantagem abaixo.</p>`,
		descriptionElement: <>
			<p>Você pode "setar" que um efeito com duração instantânea com este modificador se ative em circunstâncias específicas, como em resposta a um perigo específico, após um determinado período de tempo, em resposta a um evento específico e assim por diante - escolhido quando você aplica o modificador. Uma vez escolhido, o gatilho não pode ser alterado.</p>
			<p>As circunstâncias devem ser detectáveis por seus sentidos. Você pode adquirir efeitos de Sentidos Limitado e Ligado a Engatilhado, se desejar. Armar o efeito requer a mesma ação que usá-lo normalmente.</p>
			<p>Um efeito Engatilhado em espera pode ser detectado com um teste de Percepção (CD 10 + graduação de efeito) e em alguns casos desarmado com um teste de perícia ou poder bem sucedido (como Prestidigitação, Tecnologia, Nulificar ou outro efeito de neutralização) com uma CD de (10 + graduação de efeito).</p>
			<p>Um efeito Engatilhado funciona por uma vez por graduação neste modificador. Após sua última ativação, ele para de funcionar.</p>
			<p>Você pode aplicar uma graduação adicional de Engatilhado para ter um Gatilho Variável, permitindo que você altere o acionador do efeito cada vez que você setá-lo. Para tal, compre a vantagem abaixo.</p>
		</>
	},
	{
		id: 10038,
		name: "Engatilhado (Variável)",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Com o extra Engatilhado, esta graduação adicional lhe faz um "Gatilho Variável", permitindo que você altere o acionador do efeito cada vez que você setá-lo.</p>`,
		descriptionElement: <>
			<p>Com o extra Engatilhado, esta graduação adicional lhe faz um "Gatilho Variável", permitindo que você altere o acionador do efeito cada vez que você setá-lo.</p>
		</>
	},
	{
		id: 10021,
		name: "Impenetrável",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Uma defesa com este modificador é altamente resistente. Qualquer efeito com um modificador de dificuldade de salvamento igual ou menor que a metade da graduação de Impenetrável (arredondado para cima) não tem efeito. Então, por exemplo, Resistência Impenetrável 9 ignora Dano com 5 graduações ou menos. Efeitos Penetrantes podem atravessar Resistência Impenetrável (veja a descrição do extra Penetrante). Impenetrável foi pensado primariamente para salvamento de Resistência, para lidar com personagens imunes a certas quantidades de dano, mas pode ser aplicado a outras defesas com a permissão do mestre, para refletir personagens com defesas confiáveis contra perigos específicos.</p>`,
		descriptionElement: <>
			<p>Uma defesa com este modificador é altamente resistente. Qualquer efeito com um modificador de dificuldade de salvamento igual ou menor que a metade da graduação de Impenetrável (arredondado para cima) não tem efeito. Então, por exemplo, Resistência Impenetrável 9 ignora Dano com 5 graduações ou menos. Efeitos Penetrantes podem atravessar Resistência Impenetrável (veja a descrição do extra Penetrante). Impenetrável foi pensado primariamente para salvamento de Resistência, para lidar com personagens imunes a certas quantidades de dano, mas pode ser aplicado a outras defesas com a permissão do mestre, para refletir personagens com defesas confiáveis contra perigos específicos.</p>
		</>
	},
	{
		id: 10022,
		name: "Inato",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com este modificador é parte inata de sua natureza e não é afetado por Nulificar. O mestre deveria ter cuidado ao permitir a aplicação de Inato; o efeito deve ser uma característica essencial ou nascida com o personagem, como o tamanho de um elefante ou a natureza intangível de um fantasma. Caso o efeito não seja algo normal à espécie ou tipo do personagem, provavelmente não é inato.</p>`,
		descriptionElement: <>
			<p>Um efeito com este modificador é parte inata de sua natureza e não é afetado por Nulificar. O mestre deveria ter cuidado ao permitir a aplicação de Inato; o efeito deve ser uma característica essencial ou nascida com o personagem, como o tamanho de um elefante ou a natureza intangível de um fantasma. Caso o efeito não seja algo normal à espécie ou tipo do personagem, provavelmente não é inato.</p>
		</>
	},
	{
		id: 10023,
		name: "Incurável",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos como Cura e Regeneração não podem curar o dano causado por um efeito com este modificador; o alvo deve se recuperar à razão normal. Efeitos com o extra Persistente podem curar dano Incurável.</p>`,
		descriptionElement: <>
			<p>Efeitos como Cura e Regeneração não podem curar o dano causado por um efeito com este modificador; o alvo deve se recuperar à razão normal. Efeitos com o extra Persistente podem curar dano Incurável.</p>
		</>
	},
	{
		id: 10024,
		name: "Indireto",
		extra: true,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 4,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito à distância com este modificador pode se originar de um ponto que não seja o usuário, ignorando cobertura entre o usuário e o alvo, como paredes e outras barreiras, desde que o impedimento não conceda cobertura entre o ponto de origem do efeito e o alvo. Um efeito Indireto normalmente se origina de um ponto fixo longe de você. Em alguns casos, um efeito Indireto pode contar como um ataque surpresa.</p>
		<ul>
			<li><b>Indireto 1</b>: o efeito se origina em um ponto fixo longe de você. </li>
			<li><b>Indireto 2</b>: o efeito pode vir de qualquer ponto longe de você ou de um ponto fixo em uma direção fixa (mas não longe de você).</li>
			<li><b>Indireto 3</b>: o efeito pode vir de qualquer ponto em uma direção fixa (mas não de longe de você) ou de um ponto fixo de qualquer direção.</li>
			<li><b>Indireto 4</b>: o efeito pode se originar de qualquer ponto e mirar em qualquer direção, incluindo na sua direção (acertando um alvo à sua frente pelas costas, por exemplo).</li>
		</ul>`,
		descriptionElement: <>
			<p>Um efeito à distância com este modificador pode se originar de um ponto que não seja o usuário, ignorando cobertura entre o usuário e o alvo, como paredes e outras barreiras, desde que o impedimento não conceda cobertura entre o ponto de origem do efeito e o alvo. Um efeito Indireto normalmente se origina de um ponto fixo longe de você. Em alguns casos, um efeito Indireto pode contar como um ataque surpresa.</p>
			<ul>
				<li><b>Indireto 1</b>: o efeito se origina em um ponto fixo longe de você. </li>
				<li><b>Indireto 2</b>: o efeito pode vir de qualquer ponto longe de você ou de um ponto fixo em uma direção fixa (mas não longe de você).</li>
				<li><b>Indireto 3</b>: o efeito pode vir de qualquer ponto em uma direção fixa (mas não de longe de você) ou de um ponto fixo de qualquer direção.</li>
				<li><b>Indireto 4</b>: o efeito pode se originar de qualquer ponto e mirar em qualquer direção, incluindo na sua direção (acertando um alvo à sua frente pelas costas, por exemplo).</li>
			</ul>
		</>
	},
	{
		id: 10025,
		name: "Ligado",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: true,
		exclusive: true,
		description: `<p>Este modificador se aplica a dois ou mais efeitos, ligando-os para que funcionem em conjunção como se fossem um só. Os efeitos Ligados devem operar ao mesmo alcance. A ação exigida para usar os efeitos combinados é a mais longa entre os componentes e eles usam um único teste de ataque (caso isso seja necessário) e um único teste de salvamento (caso ambos os efeitos usem o mesmo tipo de teste). Se os efeitos tiverem salvamentos diferentes, os alvos testam contra cada efeito em separado. Efeitos Alternativos diferentes não podem ser Ligados, uma vez que não podem ser usados ao mesmo tempo por definição. No geral, o mesmo efeito não pode ser Ligado a si mesmo para "multiplicar" os resultados de um teste de salvamento falho (como dois efeitos de Dano Ligado que causam “o dobro do dano” no caso de um teste falho).</p>
		<p>Este modificador não muda o custo dos efeitos componentes; ele simplesmente soma seus custos juntos para obter o custo do efeito combinado.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Capitão Trovão tem a habilidade de disparar relâmpagos que causam choque em seus alvos com eletricidade e ensurdecem com trovões poderosos. Isso é um efeito de Dano À Distância (relâmpago), que custa 2 pontos por graduação, Ligado a uma Aflição À Distância (trovão ensurdecedor), que custa 2 pontos por graduação. O efeito combinado custa 4 pontos por graduação. <br/>
		Uma vez que os dois efeitos são à distância e exigem uma ação padrão para serem usados, o mesmo vale para o efeito combinado. Uma vez que Dano exige um teste de Resistência e Aflição exige um teste de salvamento de Esquiva, o alvo testa contra elas em separado, fazendo um teste de salvamento de Resistência contra o dano do relâmpago e um teste de Esquiva para evitar ficar surdo pelo trovão. Uma vez que os dois efeitos são Ligados, Capitão Trovão não pode arremessar um relâmpago sem o trovão ensurdecedor, nem pode tentar simplesmente ensurdecer um alvo sem acertá-lo com um relâmpago (para fazer essas coisas, Cap teria de atacar com esses efeitos sozinhos, não com Efeitos Alternativos)!</p>`,
		descriptionElement: <>
			<p>Este modificador se aplica a dois ou mais efeitos, ligando-os para que funcionem em conjunção como se fossem um só. Os efeitos Ligados devem operar ao mesmo alcance. A ação exigida para usar os efeitos combinados é a mais longa entre os componentes e eles usam um único teste de ataque (caso isso seja necessário) e um único teste de salvamento (caso ambos os efeitos usem o mesmo tipo de teste). Se os efeitos tiverem salvamentos diferentes, os alvos testam contra cada efeito em separado. Efeitos Alternativos diferentes não podem ser Ligados, uma vez que não podem ser usados ao mesmo tempo por definição. No geral, o mesmo efeito não pode ser Ligado a si mesmo para "multiplicar" os resultados de um teste de salvamento falho (como dois efeitos de Dano Ligado que causam “o dobro do dano” no caso de um teste falho).</p>
			<p>Este modificador não muda o custo dos efeitos componentes; ele simplesmente soma seus custos juntos para obter o custo do efeito combinado.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Capitão Trovão tem a habilidade de disparar relâmpagos que causam choque em seus alvos com eletricidade e ensurdecem com trovões poderosos. Isso é um efeito de Dano À Distância (relâmpago), que custa 2 pontos por graduação, Ligado a uma Aflição À Distância (trovão ensurdecedor), que custa 2 pontos por graduação. O efeito combinado custa 4 pontos por graduação. <br/>
			Uma vez que os dois efeitos são à distância e exigem uma ação padrão para serem usados, o mesmo vale para o efeito combinado. Uma vez que Dano exige um teste de Resistência e Aflição exige um teste de salvamento de Esquiva, o alvo testa contra elas em separado, fazendo um teste de salvamento de Resistência contra o dano do relâmpago e um teste de Esquiva para evitar ficar surdo pelo trovão. Uma vez que os dois efeitos são Ligados, Capitão Trovão não pode arremessar um relâmpago sem o trovão ensurdecedor, nem pode tentar simplesmente ensurdecer um alvo sem acertá-lo com um relâmpago (para fazer essas coisas, Cap teria de atacar com esses efeitos sozinhos, não com Efeitos Alternativos)!</p>
		</>
	},
	{
		id: 10026,
		name: "Multiataque",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito multiataque permite que você acerte múltiplos alvos, ou um único alvo múltiplas vezes, com a mesma ação padrão. Multiataque pode se aplicar a qualquer efeito que exija um teste de ataque. Há três maneiras de um efeito Multiataque ser usado.</p>
		<h2>Único Alvo</h2>
		<p>Para usar Multiataque contra um único alvo, faça seu teste de ataque normalmente. Caso seja bem-sucedido, aumente a CD do teste de salvamento do ataque em +2 para cada dois graus de sucesso, e +5 para três graus ou mais. Este bônus de circunstância não conta contra os limites de nível de poder.</p>
		<p>Se uma Resistência Impenetrável puder ignorar o ataque antes de qualquer aumento na CD, então o ataque não tem efeito; uma saraivada de múltiplos disparos não tem mais chance de penetrar uma Resistência Impenetrável do que apenas um tiro.</p>
		<h2>Alvos Múltiplos</h2>
		<p>Você pode usar Multiataque para acertar múltiplos alvos de uma vez só com uma rajada em arco. Role um teste de ataque por alvo no arco. Você sofre uma penalidade para cada ataque igual ao número total de alvos. Assim, realizar um multiataque contra cinco alvos tem uma penalidade de –5 para cada teste de ataque. Caso você erre um alvo, ainda assim pode tentar acertar os outros.</p>
		<h2>Ataque de Cobertura</h2>
		<p>Um Multiataque pode conceder cobertura para um aliado. Use uma ação padrão e escolha um aliado em sua linha de visão, que recebe os benefícios de cobertura contra inimigos em sua linha de visão e ao alcance de seu Multiataque (você deve ser capaz de disparar neles para manter as cabeças deles abaixadas ou esta manobra não funciona). Você não pode realizar um ataque de cobertura para um aliado em combate corpo-a-corpo. Um oponente pode ignorar a cobertura concedida por seu ataque ao custo de ser automaticamente atacado por ele; faça um teste de ataque normal para acertar o oponente.</p>`,
		descriptionElement: <>
			<p>Um efeito multiataque permite que você acerte múltiplos alvos, ou um único alvo múltiplas vezes, com a mesma ação padrão. Multiataque pode se aplicar a qualquer efeito que exija um teste de ataque. Há três maneiras de um efeito Multiataque ser usado.</p>
			<h2>Único Alvo</h2>
			<p>Para usar Multiataque contra um único alvo, faça seu teste de ataque normalmente. Caso seja bem-sucedido, aumente a CD do teste de salvamento do ataque em +2 para cada dois graus de sucesso, e +5 para três graus ou mais. Este bônus de circunstância não conta contra os limites de nível de poder.</p>
			<p>Se uma Resistência Impenetrável puder ignorar o ataque antes de qualquer aumento na CD, então o ataque não tem efeito; uma saraivada de múltiplos disparos não tem mais chance de penetrar uma Resistência Impenetrável do que apenas um tiro.</p>
			<h2>Alvos Múltiplos</h2>
			<p>Você pode usar Multiataque para acertar múltiplos alvos de uma vez só com uma rajada em arco. Role um teste de ataque por alvo no arco. Você sofre uma penalidade para cada ataque igual ao número total de alvos. Assim, realizar um multiataque contra cinco alvos tem uma penalidade de –5 para cada teste de ataque. Caso você erre um alvo, ainda assim pode tentar acertar os outros.</p>
			<h2>Ataque de Cobertura</h2>
			<p>Um Multiataque pode conceder cobertura para um aliado. Use uma ação padrão e escolha um aliado em sua linha de visão, que recebe os benefícios de cobertura contra inimigos em sua linha de visão e ao alcance de seu Multiataque (você deve ser capaz de disparar neles para manter as cabeças deles abaixadas ou esta manobra não funciona). Você não pode realizar um ataque de cobertura para um aliado em combate corpo-a-corpo. Um oponente pode ignorar a cobertura concedida por seu ataque ao custo de ser automaticamente atacado por ele; faça um teste de ataque normal para acertar o oponente.</p>
		</>
	},
	{
		id: 10027,
		name: "Penetrante",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Seu efeito ignora Resistência Impenetrável até certo grau; o alvo deve fazer um teste de salvamento contra uma graduação de efeito igual à sua graduação de Penetrante. Assim, caso um efeito de graduação 4 (Penetrante 2) acerte um alvo com Impenetrável 9, o alvo deve resistir um efeito de graduação 2 (igual à graduação de Penetrante). Se o efeito fosse de graduação 6, o alvo teria de resistir contra o efeito total de qualquer maneira, uma vez que a graduação é maior que metade da graduação de Impenetrável.</p>
		<p>Você não pode ter uma graduação de Penetrante maior que sua graduação no próprio efeito.</p>`,
		descriptionElement: <>
			<p>Seu efeito ignora Resistência Impenetrável até certo grau; o alvo deve fazer um teste de salvamento contra uma graduação de efeito igual à sua graduação de Penetrante. Assim, caso um efeito de graduação 4 (Penetrante 2) acerte um alvo com Impenetrável 9, o alvo deve resistir um efeito de graduação 2 (igual à graduação de Penetrante). Se o efeito fosse de graduação 6, o alvo teria de resistir contra o efeito total de qualquer maneira, uma vez que a graduação é maior que metade da graduação de Impenetrável.</p>
			<p>Você não pode ter uma graduação de Penetrante maior que sua graduação no próprio efeito.</p>
		</>
	},
	{
		id: 10123,
		name: "Personalizado",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: true,
		exclusive: false,
		description: `<p>Um extra de poder personalizado que pode ser usado para qualquer fim, de custo zero.</p>`,
		descriptionElement: <>
			<p>Um extra de poder personalizado que pode ser usado para qualquer fim, de custo zero.</p>
		</>
	},
	{
		id: 10028,
		name: "Personalizado",
		extra: true,
		flat: false, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `<p>Um extra de poder personalizado que pode ser usado para qualquer fim, aumentando o custo por graduação.</p>`,
		descriptionElement: <>
			<p>Um extra de poder personalizado que pode ser usado para qualquer fim, aumentando o custo por graduação.</p>
		</>
	},
	{
		id: 10029,
		name: "Personalizado",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `<p>Um extra de poder personalizado que pode ser usado para qualquer fim, de custo de pontos fixos.</p>`,
		descriptionElement: <>
			<p>Um extra de poder personalizado que pode ser usado para qualquer fim, de custo de pontos fixos.</p>
		</>
	},
	// Adicionado Posteriormente.
	{
		id: 10108,
		name: "Preciso",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode usar um efeito Preciso para realizar tarefas que exijam delicadeza e controle fino, como usar Dano Preciso para soldar ou gravar suas iniciais, Mover Objetos Preciso para digitar ou arrombar uma fechadura, Ambiente Preciso para igualar uma temperatura exata, e assim por diante. O mestre tem a palavra final sobre quais tarefas podem ser realizadas com um efeito Preciso e pode exigir testes de habilidade, perícia ou de poder para determinar o grau de precisão de qualquer tarefa.</p>`,
		descriptionElement: <>
			<p>Você pode usar um efeito Preciso para realizar tarefas que exijam delicadeza e controle fino, como usar Dano Preciso para soldar ou gravar suas iniciais, Mover Objetos Preciso para digitar ou arrombar uma fechadura, Ambiente Preciso para igualar uma temperatura exata, e assim por diante. O mestre tem a palavra final sobre quais tarefas podem ser realizadas com um efeito Preciso e pode exigir testes de habilidade, perícia ou de poder para determinar o grau de precisão de qualquer tarefa.</p>
		</>
	},
	{
		id: 10088,
		name: "Reação",
		extra: true,
		flat: false,
		ranked: false,
		rank: 3,
		maxRank: 3,
		hasTrait: true,
		exclusive: true,
		description: `<p>Cada efeito exige uma ação para ser usado: padrão, livre, ou nenhuma (para efeitos permanentes). Veja Ação em Parâmetros de Efeitos para detalhes. Este modificador altera a ação exigida por um efeito de padrão ou de livre para reação, ocorrendo automaticamente quando um evento-gatilho específico acontece. Isso é semelhante ao modificador Engatilhado (nesta mesma página), mas efeitos de reação não exigem "preparo", se originam do usuário, e podem funcionar repetidamente, desde que as exigências que os disparam sejam cumpridas.</p>
		<p>Especifique uma circunstância gatilho que ativa o efeito, como alguém tocar ou atacar o usuário, ativando um efeito ou poder específico na presença do usuário, e assim por diante. O mestre é o árbitro final de se as circunstâncias que disparam a reação são adequadas ou não para um efeito específico no contexto da série. Deve-se usar cautela para evitar que esta opção seja abusada.</p>
		<p>Quando as circunstâncias gatilho ocorrerem, o efeito se ativa automaticamente, mesmo que não seja o turno do personagem. O usuário só pode evitar que o efeito reação ocorra escolhendo desativar o efeito por completo (como uma ação livre), em cujo caso nenhuma circunstância vai dispará-lo. Para a habilidade de escolher ter algumas circunstâncias gatilho que ativam o efeito e outras não, aplique também o modificador Seletivo.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo</b>: o vilão Doutor Choque pode criar uma aura de eletricidade ao redor de seu corpo, causando dano a tudo e todos que o toquem. Isso é um efeito de Dano por Reação, que causa Dano quando o Doutor Choque é tocado. É claro que a aura do Doutor Choque atinge qualquer um ou qualquer coisa que o toque, incluindo seus aliados! A única forma de evitar isso é desligar a aura por completo. Se o Doutor Choque tivesse a habilidade de fazer com que sua aura causasse dano apenas às pessoas e coisas que ele quisesse, ele teria de ter o modificador Seletivo aplicado a este efeito também. O modificador de Reação adiciona +1 no custo por graduação a efeitos que funcionam como uma ação livre, e +3 por graduação a efeitos com uma ação padrão.</p>
		<p>O modificador reação aplica +1 custo por graduação para efeitos com uma ação livre por padrão, +3 custo por graduação para efeitos com uma ação padrão por padrão.</p>`,
		descriptionElement: <>
			<p>Cada efeito exige uma ação para ser usado: padrão, livre, ou nenhuma (para efeitos permanentes). Veja Ação em Parâmetros de Efeitos para detalhes. Este modificador altera a ação exigida por um efeito de padrão ou de livre para reação, ocorrendo automaticamente quando um evento-gatilho específico acontece. Isso é semelhante ao modificador Engatilhado (nesta mesma página), mas efeitos de reação não exigem "preparo", se originam do usuário, e podem funcionar repetidamente, desde que as exigências que os disparam sejam cumpridas.</p>
			<p>Especifique uma circunstância gatilho que ativa o efeito, como alguém tocar ou atacar o usuário, ativando um efeito ou poder específico na presença do usuário, e assim por diante. O mestre é o árbitro final de se as circunstâncias que disparam a reação são adequadas ou não para um efeito específico no contexto da série. Deve-se usar cautela para evitar que esta opção seja abusada.</p>
			<p>Quando as circunstâncias gatilho ocorrerem, o efeito se ativa automaticamente, mesmo que não seja o turno do personagem. O usuário só pode evitar que o efeito reação ocorra escolhendo desativar o efeito por completo (como uma ação livre), em cujo caso nenhuma circunstância vai dispará-lo. Para a habilidade de escolher ter algumas circunstâncias gatilho que ativam o efeito e outras não, aplique também o modificador Seletivo.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo</b>: o vilão Doutor Choque pode criar uma aura de eletricidade ao redor de seu corpo, causando dano a tudo e todos que o toquem. Isso é um efeito de Dano por Reação, que causa Dano quando o Doutor Choque é tocado. É claro que a aura do Doutor Choque atinge qualquer um ou qualquer coisa que o toque, incluindo seus aliados! A única forma de evitar isso é desligar a aura por completo. Se o Doutor Choque tivesse a habilidade de fazer com que sua aura causasse dano apenas às pessoas e coisas que ele quisesse, ele teria de ter o modificador Seletivo aplicado a este efeito também. O modificador de Reação adiciona +1 no custo por graduação a efeitos que funcionam como uma ação livre, e +3 por graduação a efeitos com uma ação padrão.</p>
			<p>O modificador reação aplica +1 custo por graduação para efeitos com uma ação livre por padrão, +3 custo por graduação para efeitos com uma ação padrão por padrão.</p>
		</>
	},
	{
		id: 10030,
		name: "Resistência Alternativa",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Um efeito com este modificador tem uma salvamento diferente do normal. A dificuldade do teste de salvamento continua a mesma, apenas o salvamento em si é que muda. Caso a mudança seja para um salvamento em geral mais baixa (e, assim, mais vantajosa), este extra aumenta o custo por graduação em +1. Se, na opinião do mestre, não houver aumento real na eficácia, apenas uma mudança no salvamento, ele tem modificador de +0.</p>`,
		descriptionElement: <>
			<p>Um efeito com este modificador tem uma salvamento diferente do normal. A dificuldade do teste de salvamento continua a mesma, apenas o salvamento em si é que muda. Caso a mudança seja para um salvamento em geral mais baixa (e, assim, mais vantajosa), este extra aumenta o custo por graduação em +1. Se, na opinião do mestre, não houver aumento real na eficácia, apenas uma mudança no salvamento, ele tem modificador de +0.</p>
		</>
	},
	{
		id: 10031,
		name: "Reversível",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode remover condições causadas por um efeito Reversível à vontade como uma ação livre, desde que o alvo esteja dentro do alcance do efeito. Exemplos incluem remover as condições de dano causadas por um efeito de Dano ou remover uma Aflição instantaneamente. Você normalmente não tem controle sobre os resultados desses efeitos.</p>`,
		descriptionElement: <>
			<p>Você pode remover condições causadas por um efeito Reversível à vontade como uma ação livre, desde que o alvo esteja dentro do alcance do efeito. Exemplos incluem remover as condições de dano causadas por um efeito de Dano ou remover uma Aflição instantaneamente. Você normalmente não tem controle sobre os resultados desses efeitos.</p>
		</>
	},
	{
		id: 10032,
		name: "Ricochetear",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode ricochetear ou desviar um efeito de ataque com este modificador de uma superfície sólida para mudar sua direção. Isso permite que você ataque dobrando esquinas, supere cobertura e possivelmente realize ataques surpresa contra um oponente. Isso não permite que você afete múltiplos alvos. O “desvio” não tem efeito além de mudar a direção do ataque.</p>
		<p>Você deve ser capaz de definir uma trilha clara para seu ataque, que deve seguir uma linha reta entre cada ricochete. Cada graduação em Ricochetear permite que você desvie o ataque uma vez antes de ele acertar. Ricochetear pode conceder um bônus para acertar devido à surpresa, de acordo com o mestre.</p>`,
		descriptionElement: <>
			<p>Você pode ricochetear ou desviar um efeito de ataque com este modificador de uma superfície sólida para mudar sua direção. Isso permite que você ataque dobrando esquinas, supere cobertura e possivelmente realize ataques surpresa contra um oponente. Isso não permite que você afete múltiplos alvos. O “desvio” não tem efeito além de mudar a direção do ataque.</p>
			<p>Você deve ser capaz de definir uma trilha clara para seu ataque, que deve seguir uma linha reta entre cada ricochete. Cada graduação em Ricochetear permite que você desvie o ataque uma vez antes de ele acertar. Ricochetear pode conceder um bônus para acertar devido à surpresa, de acordo com o mestre.</p>
		</>
	},
	{
		id: 10033,
		name: "Seletivo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito resistível com este extra é discriminante, permitindo que você decida quem é ou não afetado por ele. Isso é muito útil para efeitos de área (veja o extra Área). Você deve ser capaz de perceber de maneira acurada um alvo para decidir se ele vai ou não ser afetado. Para um grau de seletividade com efeitos não resistíveis, use o modificador Preciso.</p>`,
		descriptionElement: <>
			<p>Um efeito resistível com este extra é discriminante, permitindo que você decida quem é ou não afetado por ele. Isso é muito útil para efeitos de área (veja o extra Área). Você deve ser capaz de perceber de maneira acurada um alvo para decidir se ele vai ou não ser afetado. Para um grau de seletividade com efeitos não resistíveis, use o modificador Preciso.</p>
		</>
	},
	{
		id: 10034,
		name: "Sustentado",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Aplicado a um efeito de duração permanente, este modificador torna sua duração em sustentada, o que exige uma ação livre para ser usado (em vez de nenhuma, como outros efeitos permanentes). O benefício é que o efeito sustentado pode ser melhorado usando esforço extra, inclusive para realizar façanhas de poder. O problema é que o efeito exige uma ação livre todo turno para ser mantido, e caso você seja incapaz disso, o efeito é desligado.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> o efeito Proteção é permanente, o que significa que sempre protege o personagem, mas concentrar-se ou esforçar-se não torna o efeito mais protetor, e o personagem também não pode usá-lo para façanhas de poder. Proteção Sustentada pode ser ligado e desligado, melhorado com esforço extra e usado para façanhas de poder. Isso pode representar um poder como um campo de força ou densidade ampliada.</p>`,
		descriptionElement: <>
			<p>Aplicado a um efeito de duração permanente, este modificador torna sua duração em sustentada, o que exige uma ação livre para ser usado (em vez de nenhuma, como outros efeitos permanentes). O benefício é que o efeito sustentado pode ser melhorado usando esforço extra, inclusive para realizar façanhas de poder. O problema é que o efeito exige uma ação livre todo turno para ser mantido, e caso você seja incapaz disso, o efeito é desligado.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> o efeito Proteção é permanente, o que significa que sempre protege o personagem, mas concentrar-se ou esforçar-se não torna o efeito mais protetor, e o personagem também não pode usá-lo para façanhas de poder. Proteção Sustentada pode ser ligado e desligado, melhorado com esforço extra e usado para façanhas de poder. Isso pode representar um poder como um campo de força ou densidade ampliada.</p>
		</>
	},
	{
		id: 10035,
		name: "Sutil",
		extra: true,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: true,
		exclusive: true,
		description: `<p>Efeitos sutis não são perceptíveis. Um efeito sutil pode ser usado para pegar um alvo desatento e em alguns casos se qualifica para um ataque surpresa. Com 1 graduação, o efeito se torna difícil de ser percebido; um teste de Percepção com CD 20 é necessário, ou o efeito é perceptível apenas a certos sentidos exóticos (de acordo com o mestre). Com 2 graduações, o efeito se torna completamente não detectável.</p>`,
		descriptionElement: <>
			<p>Efeitos sutis não são perceptíveis. Um efeito sutil pode ser usado para pegar um alvo desatento e em alguns casos se qualifica para um ataque surpresa. Com 1 graduação, o efeito se torna difícil de ser percebido; um teste de Percepção com CD 20 é necessário, ou o efeito é perceptível apenas a certos sentidos exóticos (de acordo com o mestre). Com 2 graduações, o efeito se torna completamente não detectável.</p>
		</>
	},
	{
		id: 10036,
		name: "Teleguiado",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador concede a um efeito de ataque à distância uma oportunidade adicional de atingir o alvo. Caso um teste de ataque com um efeito Teleguiado falhe, ele tenta acertar o alvo de novo no início do seu próximo turno, o que exige apenas uma ação livre para manter e permite que você realize outras ações, incluindo fazer outro ataque. Cada graduação em Teleguiado concede ao efeito um teste de ataque adicional, mas ainda assim ele só ganha um teste por rodada.</p>
		<p>O efeito Teleguiado usa o mesmo sentido acurado que o ataque original para "rastrear" seu alvo, então camuflagem eficaz contra esse sentido pode confundir o efeito e fazer com que ele erre. Caso um ataque Teleguiado erre devido à camuflagem, ele perde a “trava” no alvo e não ganha nenhuma nova tentativa de acertar. Você pode pegar Sentidos Ligados ao efeito Teleguiado, caso desejado (para criar coisas como mísseis guiados por calor ou por radar, por exemplo). Caso um ataque Teleguiado seja contra-atacado antes de acertar, ele perde quaisquer chances de acertar. O mesmo vale caso ele acerte um alvo diferente.</p>`,
		descriptionElement: <>
			<p>Este modificador concede a um efeito de ataque à distância uma oportunidade adicional de atingir o alvo. Caso um teste de ataque com um efeito Teleguiado falhe, ele tenta acertar o alvo de novo no início do seu próximo turno, o que exige apenas uma ação livre para manter e permite que você realize outras ações, incluindo fazer outro ataque. Cada graduação em Teleguiado concede ao efeito um teste de ataque adicional, mas ainda assim ele só ganha um teste por rodada.</p>
			<p>O efeito Teleguiado usa o mesmo sentido acurado que o ataque original para "rastrear" seu alvo, então camuflagem eficaz contra esse sentido pode confundir o efeito e fazer com que ele erre. Caso um ataque Teleguiado erre devido à camuflagem, ele perde a “trava” no alvo e não ganha nenhuma nova tentativa de acertar. Você pode pegar Sentidos Ligados ao efeito Teleguiado, caso desejado (para criar coisas como mísseis guiados por calor ou por radar, por exemplo). Caso um ataque Teleguiado seja contra-atacado antes de acertar, ele perde quaisquer chances de acertar. O mesmo vale caso ele acerte um alvo diferente.</p>
		</>
	},
	{
		id: 10037,
		name: "Traiçoeiro",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador é parecido com o modificador Sutil (veja esta mesma seção), exceto pelo fato de que Traiçoeiro torna o resultado de um efeito mais difícil de detectar em vez de tornar o próprio efeito mais difícil de ser detectado. Por exemplo, um alvo sofrendo de Dano Traiçoeiro não está nem mesmo consciente de que foi ferido. Alguém afetado por um Enfraquecer Traiçoeiro sente-se bem até que algum tipo de deficiência deixe óbvio que o indivíduo está mais fraco, e assim por diante. O alvo de um efeito traiçoeiro pode ficar sem saber do perigo até que seja tarde demais!</p>
		<p>Um efeito Traiçoeiro é detectável tanto por um teste de perícia de CD 20 (normalmente Percepção, embora perícias como Especialidade, Intuição e Tratamento também se apliquem em outros casos) quanto por um sentido especialmente incomum, como um efeito mágico Traiçoeiro perceptível através de Detectar Magia ou de Consciência de Magia. Perceba que Traiçoeiro não torna o efeito em si mais difícil de ser notado; aplique o modificador Sutil para isso. Então, é possível para um efeito Traiçoeiro ativo ser percebido: o alvo pode perceber o uso do efeito, mas não seus resultados: o efeito parece "inofensivo" ou não parece "fazer nada", uma vez que o alvo não consegue detectar seus resultados.</p>`,
		descriptionElement: <>
			<p>Este modificador é parecido com o modificador Sutil (veja esta mesma seção), exceto pelo fato de que Traiçoeiro torna o resultado de um efeito mais difícil de detectar em vez de tornar o próprio efeito mais difícil de ser detectado. Por exemplo, um alvo sofrendo de Dano Traiçoeiro não está nem mesmo consciente de que foi ferido. Alguém afetado por um Enfraquecer Traiçoeiro sente-se bem até que algum tipo de deficiência deixe óbvio que o indivíduo está mais fraco, e assim por diante. O alvo de um efeito traiçoeiro pode ficar sem saber do perigo até que seja tarde demais!</p>
			<p>Um efeito Traiçoeiro é detectável tanto por um teste de perícia de CD 20 (normalmente Percepção, embora perícias como Especialidade, Intuição e Tratamento também se apliquem em outros casos) quanto por um sentido especialmente incomum, como um efeito mágico Traiçoeiro perceptível através de Detectar Magia ou de Consciência de Magia. Perceba que Traiçoeiro não torna o efeito em si mais difícil de ser notado; aplique o modificador Sutil para isso. Então, é possível para um efeito Traiçoeiro ativo ser percebido: o alvo pode perceber o uso do efeito, mas não seus resultados: o efeito parece "inofensivo" ou não parece "fazer nada", uma vez que o alvo não consegue detectar seus resultados.</p>
		</>
	},
	// ----------------------------------------------
	// Falhas
	// ----------------------------------------------
	{
		id: 11000,
		name: "Ação Aumentada",
		extra: false,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 3,
		hasTrait: false,
		exclusive: true,
		description: `<p>Usar um efeito exige um dos seguintes tipos de ação: padrão, movimento, livre ou reação. Cada aumento na ação exigida do tipo de ação básica de um efeito (livre para movimento, por exemplo) vale –1 por modificador de graduação.</p>`,
		descriptionElement: <>
			<p>Usar um efeito exige um dos seguintes tipos de ação: padrão, movimento, livre ou reação. Cada aumento na ação exigida do tipo de ação básica de um efeito (livre para movimento, por exemplo) vale –1 por modificador de graduação.</p>
		</>
	},
	{
		id: 11001,
		name: "Alcance Diminuído",
		extra: false,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 3,
		hasTrait: false,
		exclusive: true,
		description: `<p>Cada graduação em Alcance Reduzido diminui os alcances curto, médio e longo de um efeito. Uma graduação nesta falha dá a um efeito um alcance curto de 3 metros x graduação de poder, um alcance médio de 7,5 metros x graduação de poder, e um alcance longo de 15 metros x graduação de poder. Uma segunda graduação diminui os multiplicadores para 1,5 metros, 3 metros e 7,5 metros, e uma terceira graduação os diminui para 60 centímetros, 1,5 metros e 3 metros. Três graduações é o máximo que um personagem pode ter nesta falha.</p>`,
		descriptionElement: <>
			<p>Cada graduação em Alcance Reduzido diminui os alcances curto, médio e longo de um efeito. Uma graduação nesta falha dá a um efeito um alcance curto de 3 metros x graduação de poder, um alcance médio de 7,5 metros x graduação de poder, e um alcance longo de 15 metros x graduação de poder. Uma segunda graduação diminui os multiplicadores para 1,5 metros, 3 metros e 7,5 metros, e uma terceira graduação os diminui para 60 centímetros, 1,5 metros e 3 metros. Três graduações é o máximo que um personagem pode ter nesta falha.</p>
		</>
	},
	{
		id: 11002,
		name: "Ativação",
		extra: false,
		flat: true, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um poder com esta falha exige uma ação para ser preparado ou ativado antes que seus efeitos sejam utilizáveis. Caso o poder exija uma ação de movimento para ser ativado, a falha é de –1 ponto. Caso exija uma ação padrão, a falha é de –2 pontos. Uma Ativação que leve menos de uma ação de movimento não é uma falha, embora possa se qualificar como uma complicação (veja Perda de Poder para detalhes de complicações).</p>
		<p>Ativação não tem outro efeito além de fazer com que todos os efeitos de um poder estejam disponíveis. Os efeitos em si mesmos ainda exigem suas ações normais para serem usados. Você pode usar os efeitos de um poder no mesmo turno em que os ativa, desde que tenha ações suficientes para fazê-lo. Caso o poder seja desativado — voluntariamente ou involuntariamente via efeitos como Nulificar — você deve ativá-lo de novo para usar qualquer um de seus efeitos.</p>
		<p>Ativação se aplica a um poder inteiro e a todos os seus efeitos. Ativar o poder faz com que todos os seus efeitos estejam online e os torna disponíveis. Caso você tenha de ativar efeitos diferentes separadamente, aplique esta falha a cada um deles, o que exige ações separadas para cada um. Caso a Ativação não seja automática, aplique também a falha Exige Teste no poder inteiro e faça com que o jogador realize os testes necessários para ativar o poder. Caso o teste falhe, o poder não é ativado, e o personagem tem de usar a ação de ativação de novo.</p>

		<h2>Ativação e Efeitos Permanentes</h2>
		<p>A falha Ativação permite que efeitos permanentes que são parte de um poder sejam desligados, mas apenas quando o poder como um todo for desativado. Ela não afeta os outros aspectos de duração permanente, nem mesmo a incapacidade de melhorar o efeito com esforço extra. O mestre deveria decidir se permitir que um efeito permanente tenha uma Ativação é apropriado, baseado no efeito específico e em quaisquer outros com que ele seja combinado no poder.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Muralha tem o poder de assumir uma forma rochosa superforte. Isso é uma combinação dos efeitos Força Aumentada, Proteção Impenetrável, e Poder de Carga. O jogador de Muralha aplica a falha Ativação ao poder, dizendo que Muralha tem de se concentrar e usar uma ação padrão para assumir sua forma rochosa. Isso reduz o custo total dos três efeitos em 2 pontos de personagem e significa que a menos que Muralha use uma ação padrão para ativar sua forma rochosa, ele não pode usar os efeitos do poder, incluindo-se aí aqueles permanentes, como Proteção.</p>`,
		descriptionElement: <>
			<p>Um poder com esta falha exige uma ação para ser preparado ou ativado antes que seus efeitos sejam utilizáveis. Caso o poder exija uma ação de movimento para ser ativado, a falha é de –1 ponto. Caso exija uma ação padrão, a falha é de –2 pontos. Uma Ativação que leve menos de uma ação de movimento não é uma falha, embora possa se qualificar como uma complicação (veja Perda de Poder para detalhes de complicações).</p>
			<p>Ativação não tem outro efeito além de fazer com que todos os efeitos de um poder estejam disponíveis. Os efeitos em si mesmos ainda exigem suas ações normais para serem usados. Você pode usar os efeitos de um poder no mesmo turno em que os ativa, desde que tenha ações suficientes para fazê-lo. Caso o poder seja desativado — voluntariamente ou involuntariamente via efeitos como Nulificar — você deve ativá-lo de novo para usar qualquer um de seus efeitos.</p>
			<p>Ativação se aplica a um poder inteiro e a todos os seus efeitos. Ativar o poder faz com que todos os seus efeitos estejam online e os torna disponíveis. Caso você tenha de ativar efeitos diferentes separadamente, aplique esta falha a cada um deles, o que exige ações separadas para cada um. Caso a Ativação não seja automática, aplique também a falha Exige Teste no poder inteiro e faça com que o jogador realize os testes necessários para ativar o poder. Caso o teste falhe, o poder não é ativado, e o personagem tem de usar a ação de ativação de novo.</p>

			<h2>Ativação e Efeitos Permanentes</h2>
			<p>A falha Ativação permite que efeitos permanentes que são parte de um poder sejam desligados, mas apenas quando o poder como um todo for desativado. Ela não afeta os outros aspectos de duração permanente, nem mesmo a incapacidade de melhorar o efeito com esforço extra. O mestre deveria decidir se permitir que um efeito permanente tenha uma Ativação é apropriado, baseado no efeito específico e em quaisquer outros com que ele seja combinado no poder.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Muralha tem o poder de assumir uma forma rochosa superforte. Isso é uma combinação dos efeitos Força Aumentada, Proteção Impenetrável, e Poder de Carga. O jogador de Muralha aplica a falha Ativação ao poder, dizendo que Muralha tem de se concentrar e usar uma ação padrão para assumir sua forma rochosa. Isso reduz o custo total dos três efeitos em 2 pontos de personagem e significa que a menos que Muralha use uma ação padrão para ativar sua forma rochosa, ele não pode usar os efeitos do poder, incluindo-se aí aqueles permanentes, como Proteção.</p>
		</>
	},
	{
		id: 11003,
		name: "Baseado em Agarrar",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito de ataque com esta falha exige que você agarre com sucesso um alvo antes de usar o efeito (veja Agarrar). No geral, isso se aplica a um efeito que tenha alcance perto, uma vez que você tem de estar em combate corpo-a-corpo para agarrar. Caso o alcance padrão do efeito não seja perto, aplique também o modificador Perto. Caso falhe em agarrar, você não pode usar o efeito. Se a tentativa de agarrar for bem sucedida, o efeito ocorre automaticamente como uma reação.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Lampreia tem um toque drenador que é um efeito baseado em Agarrar com Enfraquecer Força. Assim, o monstruoso vilão tem que usar uma ação padrão para agarrar antes de usá-lo. Caso seu teste de ataque corpo-a-corpo acerte, o alvo faz um teste de salvamento de Esquiva ou de Fortitude contra o teste de Força de Lampreia. Caso falhe, o alvo então faz um teste de salvamento de Fortitude contra o efeito Enfraquecer do vilão, para ver quanta Força Lampreia consegue drenar.</p>
		<p>Em essência, esta falha é uma forma de Resistível, com um teste de agarrar em vez de um teste de salvamento normal (veja a falha Resistível para mais detalhes).</p>`,
		descriptionElement: <>
			<p>Um efeito de ataque com esta falha exige que você agarre com sucesso um alvo antes de usar o efeito (veja Agarrar). No geral, isso se aplica a um efeito que tenha alcance perto, uma vez que você tem de estar em combate corpo-a-corpo para agarrar. Caso o alcance padrão do efeito não seja perto, aplique também o modificador Perto. Caso falhe em agarrar, você não pode usar o efeito. Se a tentativa de agarrar for bem sucedida, o efeito ocorre automaticamente como uma reação.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Lampreia tem um toque drenador que é um efeito baseado em Agarrar com Enfraquecer Força. Assim, o monstruoso vilão tem que usar uma ação padrão para agarrar antes de usá-lo. Caso seu teste de ataque corpo-a-corpo acerte, o alvo faz um teste de salvamento de Esquiva ou de Fortitude contra o teste de Força de Lampreia. Caso falhe, o alvo então faz um teste de salvamento de Fortitude contra o efeito Enfraquecer do vilão, para ver quanta Força Lampreia consegue drenar.</p>
			<p>Em essência, esta falha é uma forma de Resistível, com um teste de agarrar em vez de um teste de salvamento normal (veja a falha Resistível para mais detalhes).</p>
		</>
	},
	{
		id: 11004,
		name: "Cansativo",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com esta falha faz com que você sofra um nível de fatiga quando o usa. Você se recupera dessa fatiga normalmente, e pode usar pontos de vitória para sobrepujá-la, gastando o ponto de vitória no início da rodada seguinte a usar o efeito cansativo. Em essência, o poder exige esforço extra para ser usado (veja Esforço Extra). Isso torna Cansativo em uma falha útil para criar um efeito que você só possa usar com esforço extra.</p>
		<p>Cansativo é normalmente aplicado a apenas algumas graduações de um efeito, para representar um nível mais alto do efeito, utilizável apenas com esforço extra. Por exemplo, um herói pode ter um efeito de Dano com 12 graduações, mas normalmente usa apenas 8 graduações. As 4 graduações restantes são Cansativas, então usá-las deixa o herói fatigado rápido. Um efeito Cansativo pode ser combinado com esforço extra, mas a fatiga se soma, causando no mínimo dois níveis de fatiga por uso.</p>`,
		descriptionElement: <>
			<p>Um efeito com esta falha faz com que você sofra um nível de fatiga quando o usa. Você se recupera dessa fatiga normalmente, e pode usar pontos de vitória para sobrepujá-la, gastando o ponto de vitória no início da rodada seguinte a usar o efeito cansativo. Em essência, o poder exige esforço extra para ser usado (veja Esforço Extra). Isso torna Cansativo em uma falha útil para criar um efeito que você só possa usar com esforço extra.</p>
			<p>Cansativo é normalmente aplicado a apenas algumas graduações de um efeito, para representar um nível mais alto do efeito, utilizável apenas com esforço extra. Por exemplo, um herói pode ter um efeito de Dano com 12 graduações, mas normalmente usa apenas 8 graduações. As 4 graduações restantes são Cansativas, então usá-las deixa o herói fatigado rápido. Um efeito Cansativo pode ser combinado com esforço extra, mas a fatiga se soma, causando no mínimo dois níveis de fatiga por uso.</p>
		</>
	},
	{
		id: 11052,
		name: "Concentração",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Aplicada a um efeito com duração sustentada, este modificador transforma a duração em concentração, o que exige uma ação padrão, em vez de uma ação livre, todo turno para manter o efeito. Veja Duração, no livro base, na seção de Poderes.</p>`,
		descriptionElement: <>
			<p>Aplicada a um efeito com duração sustentada, este modificador transforma a duração em concentração, o que exige uma ação padrão, em vez de uma ação livre, todo turno para manter o efeito. Veja Duração, no livro base, na seção de Poderes.</p>
		</>
	},
	{
		id: 11005,
		name: "Dependente de Sentido",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>O alvo de um efeito Dependente de Sentido deve ser capaz de perceber o efeito para que ele funcione. O alvo ganha um teste de salvamento de Esquiva. Sucesso significa que o alvo consegue olhar para o lado, cobrir os ouvidos, etc., e o efeito não funciona. Caso contrário, o efeito funciona normalmente e o alvo faz o teste de salvamento de sempre contra o efeito, se houver algum.</p>
		<p>Oponentes conscientes de um efeito Dependente de deliberadamente: olhar para o lado, cobrir ou bloquear os ouvidos, etc. Isso concede um bônus de +10 em testes de salvamento contra o efeito, mas também dá camuflagem parcial contra o sentido em questão. Um oponente incapaz de usar um sentido (cego, surdo, etc.) é imune a todos os efeitos dependentes dele. Oponentes podem fazer isso fechando os olhos, usando plugues nos ouvidos ou nariz, ou usando outro efeito, como Camuflagem.</p>
		<p>Isso concede camuflagem total contra o sentido em questão. Efeitos sensoriais são Dependentes de Sentido por definição, e não podem receber esta falha. Para dar a um alvo salvamento adicional contra um efeito sensorial, use a falha Resistível Sentido também podem bloquear o sentido em questão.</p>`,
		descriptionElement: <>
			<p>O alvo de um efeito Dependente de Sentido deve ser capaz de perceber o efeito para que ele funcione. O alvo ganha um teste de salvamento de Esquiva. Sucesso significa que o alvo consegue olhar para o lado, cobrir os ouvidos, etc., e o efeito não funciona. Caso contrário, o efeito funciona normalmente e o alvo faz o teste de salvamento de sempre contra o efeito, se houver algum.</p>
			<p>Oponentes conscientes de um efeito Dependente de deliberadamente: olhar para o lado, cobrir ou bloquear os ouvidos, etc. Isso concede um bônus de +10 em testes de salvamento contra o efeito, mas também dá camuflagem parcial contra o sentido em questão. Um oponente incapaz de usar um sentido (cego, surdo, etc.) é imune a todos os efeitos dependentes dele. Oponentes podem fazer isso fechando os olhos, usando plugues nos ouvidos ou nariz, ou usando outro efeito, como Camuflagem.</p>
			<p>Isso concede camuflagem total contra o sentido em questão. Efeitos sensoriais são Dependentes de Sentido por definição, e não podem receber esta falha. Para dar a um alvo salvamento adicional contra um efeito sensorial, use a falha Resistível Sentido também podem bloquear o sentido em questão.</p>
		</>
	},
	{
		id: 11006,
		name: "Dissipação",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sempre que você usa um efeito com esta falha, ele perde 1 graduação de eficiência. Para efeitos com duração mais longa que instantâneo, cada rodada é considerada "um uso". Quando o efeito alcançar 0 graduações, ele deixa de funcionar. Um efeito dissipado pode ser "recuperado" de alguma forma, sendo recarregado, com descanso, reparos, e assim por diante. O mestre decide quando e como um efeito dissipado se recupera, mas no geral deve ser algo que ocorra fora de combate e que leve pelo menos uma hora. O mestre deve permitir que um herói recupere um efeito dissipado imediata e completamente gastando um ponto de vitória.</p>`,
		descriptionElement: <>
			<p>Sempre que você usa um efeito com esta falha, ele perde 1 graduação de eficiência. Para efeitos com duração mais longa que instantâneo, cada rodada é considerada "um uso". Quando o efeito alcançar 0 graduações, ele deixa de funcionar. Um efeito dissipado pode ser "recuperado" de alguma forma, sendo recarregado, com descanso, reparos, e assim por diante. O mestre decide quando e como um efeito dissipado se recupera, mas no geral deve ser algo que ocorra fora de combate e que leve pelo menos uma hora. O mestre deve permitir que um herói recupere um efeito dissipado imediata e completamente gastando um ponto de vitória.</p>
		</>
	},
	{
		id: 11007,
		name: "Distância Reduzida",
		extra: false,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos têm alcance perto, à distância ou percepção. Diminuir o alcance de um efeito em um passo (de à distância para perto, por exemplo) vale 1 ponto por graduação. Alguns efeitos têm seu alcance determinado pela graduação. Para alterar o alcance do efeito, aumente ou diminua sua graduação; esta falha então não se aplica. Efeitos que têm alcance perto como padrão não podem ter seu alcance diminuído ainda mais.</p>`,
		descriptionElement: <>
			<p>Efeitos têm alcance perto, à distância ou percepção. Diminuir o alcance de um efeito em um passo (de à distância para perto, por exemplo) vale 1 ponto por graduação. Alguns efeitos têm seu alcance determinado pela graduação. Para alterar o alcance do efeito, aumente ou diminua sua graduação; esta falha então não se aplica. Efeitos que têm alcance perto como padrão não podem ter seu alcance diminuído ainda mais.</p>
		</>
	},
	{
		id: 11008,
		name: "Distrativo",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Usar um efeito com Distrativo exige mais concentração que o normal, fazendo com que você fique vulnerável quando usa o efeito, até o início do seu próximo turno.</p>`,
		descriptionElement: <>
			<p>Usar um efeito com Distrativo exige mais concentração que o normal, fazendo com que você fique vulnerável quando usa o efeito, até o início do seu próximo turno.</p>
		</>
	},
	{
		id: 11009,
		name: "Efeito Colateral",
		extra: false,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: true,
		exclusive: true,
		description: `<p>Falhar no uso de um efeito com esta falha causa algum efeito colateral problemático. Falhas incluem errar um efeito de ataque, ou o alvo resistir com sucesso contra o efeito. Caso o efeito colateral ocorra sempre que você usar o efeito, seja você bem-sucedido ou não, ele vale –2 por graduação.</p>
		<p>A natureza exata do efeito colateral fica a seu cargo e do mestre. Como regra geral, deveria ser um efeito de mais ou menos com o mesmo valor que o efeito com esta falha. Então, um efeito com um custo de 20 pontos deveria ter um efeito colateral de 20 pontos. Efeitos colaterais típicos incluem Aflição, Dano ou Enfraquecer, ou o efeito básico em si mesmo (em essência, ele rebate e afeta você). O Efeito Colateral não exige um teste de ataque e afeta apenas você, embora o mestre possa permitir alguns Efeitos Colaterais com o modificador Área, em uma avaliação caso a caso. Você pode fazer um teste de salvamento normal contra o Efeito Colateral. Caso você seja imune a seus próprios poderes, você não é imune a seus efeitos colaterais.</p>
		<p>O mestre também pode permitir uma Complicação Efeito Colateral que, em essência, impõe uma complicação sobre você sem recompensá-lo com um ponto de vitória. Veja Complicações.</p>`,
		descriptionElement: <>
			<p>Falhar no uso de um efeito com esta falha causa algum efeito colateral problemático. Falhas incluem errar um efeito de ataque, ou o alvo resistir com sucesso contra o efeito. Caso o efeito colateral ocorra sempre que você usar o efeito, seja você bem-sucedido ou não, ele vale –2 por graduação.</p>
			<p>A natureza exata do efeito colateral fica a seu cargo e do mestre. Como regra geral, deveria ser um efeito de mais ou menos com o mesmo valor que o efeito com esta falha. Então, um efeito com um custo de 20 pontos deveria ter um efeito colateral de 20 pontos. Efeitos colaterais típicos incluem Aflição, Dano ou Enfraquecer, ou o efeito básico em si mesmo (em essência, ele rebate e afeta você). O Efeito Colateral não exige um teste de ataque e afeta apenas você, embora o mestre possa permitir alguns Efeitos Colaterais com o modificador Área, em uma avaliação caso a caso. Você pode fazer um teste de salvamento normal contra o Efeito Colateral. Caso você seja imune a seus próprios poderes, você não é imune a seus efeitos colaterais.</p>
			<p>O mestre também pode permitir uma Complicação Efeito Colateral que, em essência, impõe uma complicação sobre você sem recompensá-lo com um ponto de vitória. Veja Complicações.</p>
		</>
	},
	{
		id: 11010,
		name: "Exige Teste",
		extra: false,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Um efeito com esta falha exige um teste de algum tipo — normalmente um teste de perícia — com uma classe de dificuldade igual a 10 + graduações em Exige Teste. Caso o teste falhe, o efeito não funciona, embora a ação exigida para usá-lo tenha sido gasta (então, tentar ativar um efeito com uma ação padrão leva uma ação padrão, tenha o teste sido bem-sucedido ou não).</p>
		<p>Caso o teste seja bem-sucedido, o personagem ganha o uso de 1 graduação do efeito por ponto que o teste supere a CD. Assim, um teste com resultado 14 permite que o personagem use até 4 graduações do efeito. Caso uma graduação menor do efeito não faça nada, então é como se o teste tivesse falhado.</p>
		<p>O teste exigido ocorre como parte da ação para usar o efeito e não concede outro benefício que não seja ajudar a ativá-lo. Modificadores normais se aplicam ao teste, e caso você seja incapaz de fazer o teste exigido por alguma razão, o efeito não funciona.</p>
		<p>Um 1 natural rolado no teste significa que ele falha automaticamente, independente do resultado do teste. Assim, há uma pequena chance de que o efeito não vai funcionar, independente do bônus no teste do personagem.</p>
		<p>Este teste deve ser em adição a qualquer teste normalmente exigido para o efeito. Assim, por exemplo, o teste normal de Percepção feito em conjunção com um efeito sensorial não conta como uma aplicação desta falha, e aplicá-la significa que um teste adicional é exigido antes do(s) teste(s) normalmente exigido(s).</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> um conjurador tem Sentidos 4 (Detectar Magia, À Distância, Acurado, Analisar) com Teste Exigido 4 de Especialidade: Magia. O jogador precisa fazer um teste de perícia de CD 14 (10 + 4 graduações de falha) para ser bem-sucedido em conjurar magias, seguido de um teste normal de Percepção para perceber qualquer coisa presente, e talvez até outro teste de Especialidade para interpretar o que seu personagem percebeu.</p>
		
		<h2>Exemplos</h2>
		<p>Testes de perícia que podem ser exigidos por um efeito incluem:</p>
		<ul>
			<li><b>Acrobacia:</b> adequado a efeitos que exigem alguma medida de coordenação ou manobras complexas.</li>
			<li><b>Enganação:</b> bom para efeitos voltados para enganar, especialmente para efeitos sensoriais como Camuflagem ou Ilusão, e efeitos de disfarce ou de alteração de forma, como Morfar.</li>
			<li><b>Especialidade:</b> um teste da perícia Especialidade pode representar ter de saber alguma coisa sobre o alvo do efeito ou ter de saber algo sobre o próprio efeito.</li>
			<li><b>Furtividade:</b> mais apropriado para efeitos sensoriais, especialmente Camuflagem.</li>
			<li><b>Intimidação:</b> útil para efeitos voltados para causar medo e também para efeitos igualmente ofensivos como Aflição</li>
			<li><b>Tecnologia:</b> operar um dispositivo complexo pode exigir um teste de Tecnologia.</li>
		</ul>`,
		descriptionElement: <>
			<p>Um efeito com esta falha exige um teste de algum tipo — normalmente um teste de perícia — com uma classe de dificuldade igual a 10 + graduações em Exige Teste. Caso o teste falhe, o efeito não funciona, embora a ação exigida para usá-lo tenha sido gasta (então, tentar ativar um efeito com uma ação padrão leva uma ação padrão, tenha o teste sido bem-sucedido ou não).</p>
			<p>Caso o teste seja bem-sucedido, o personagem ganha o uso de 1 graduação do efeito por ponto que o teste supere a CD. Assim, um teste com resultado 14 permite que o personagem use até 4 graduações do efeito. Caso uma graduação menor do efeito não faça nada, então é como se o teste tivesse falhado.</p>
			<p>O teste exigido ocorre como parte da ação para usar o efeito e não concede outro benefício que não seja ajudar a ativá-lo. Modificadores normais se aplicam ao teste, e caso você seja incapaz de fazer o teste exigido por alguma razão, o efeito não funciona.</p>
			<p>Um 1 natural rolado no teste significa que ele falha automaticamente, independente do resultado do teste. Assim, há uma pequena chance de que o efeito não vai funcionar, independente do bônus no teste do personagem.</p>
			<p>Este teste deve ser em adição a qualquer teste normalmente exigido para o efeito. Assim, por exemplo, o teste normal de Percepção feito em conjunção com um efeito sensorial não conta como uma aplicação desta falha, e aplicá-la significa que um teste adicional é exigido antes do(s) teste(s) normalmente exigido(s).</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> um conjurador tem Sentidos 4 (Detectar Magia, À Distância, Acurado, Analisar) com Teste Exigido 4 de Especialidade: Magia. O jogador precisa fazer um teste de perícia de CD 14 (10 + 4 graduações de falha) para ser bem-sucedido em conjurar magias, seguido de um teste normal de Percepção para perceber qualquer coisa presente, e talvez até outro teste de Especialidade para interpretar o que seu personagem percebeu.</p>
			
			<h2>Exemplos</h2>
			<p>Testes de perícia que podem ser exigidos por um efeito incluem:</p>
			<ul>
				<li><b>Acrobacia:</b> adequado a efeitos que exigem alguma medida de coordenação ou manobras complexas.</li>
				<li><b>Enganação:</b> bom para efeitos voltados para enganar, especialmente para efeitos sensoriais como Camuflagem ou Ilusão, e efeitos de disfarce ou de alteração de forma, como Morfar.</li>
				<li><b>Especialidade:</b> um teste da perícia Especialidade pode representar ter de saber alguma coisa sobre o alvo do efeito ou ter de saber algo sobre o próprio efeito.</li>
				<li><b>Furtividade:</b> mais apropriado para efeitos sensoriais, especialmente Camuflagem.</li>
				<li><b>Intimidação:</b> útil para efeitos voltados para causar medo e também para efeitos igualmente ofensivos como Aflição</li>
				<li><b>Tecnologia:</b> operar um dispositivo complexo pode exigir um teste de Tecnologia.</li>
			</ul>
		</>
	},
	{
		id: 11011,
		name: "Inconstante (Chance)",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito Inconstante não funciona o tempo todo. Role um dado a cada rodada antes de usar ou de manter o efeito. Caso o resultado seja 10 ou menos, ele não funciona nesta rodada, mas ainda assim você gastou a ação exigida pelo efeito. Você pode rolar de novo na próxima rodada para ver se ele funciona, embora deva gastar a ação normal necessária para ativar o efeito de novo. Gastar um ponto de personagem em seu "teste de constância" permite que você seja bem-sucedido automaticamente (uma vez que o resultado será no mínimo 11).</p>
		<div className='behindTheMask'> 
			<header>Recarregando e Reiniciando</header>
			<article>
				<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
				<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Calibre, um vigilante com arma em punho, tem uma variedade de armas (adquiridas via a vantagem Equipamento). No geral, ele tem munição suficiente para não se preocupar, não importa quantos tiros ele dispare ou quantos bandidos ele despache com suas armas. Mas, quando o mestre decide que as armas de Calibre ficam sem munição no meio de um tiroteio, o jogador ganha um ponto de vitória pela complicação, forçando o herói a bolar um novo plano de ação, e rápido!</p>
			</article>
		</div>`,
		descriptionElement: <>
			<p>Um efeito Inconstante não funciona o tempo todo. Role um dado a cada rodada antes de usar ou de manter o efeito. Caso o resultado seja 10 ou menos, ele não funciona nesta rodada, mas ainda assim você gastou a ação exigida pelo efeito. Você pode rolar de novo na próxima rodada para ver se ele funciona, embora deva gastar a ação normal necessária para ativar o efeito de novo. Gastar um ponto de personagem em seu "teste de constância" permite que você seja bem-sucedido automaticamente (uma vez que o resultado será no mínimo 11).</p>
			<div className='behindTheMask'> 
            	<header>Recarregando e Reiniciando</header>
            	<article>
					<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
					<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Calibre, um vigilante com arma em punho, tem uma variedade de armas (adquiridas via a vantagem Equipamento). No geral, ele tem munição suficiente para não se preocupar, não importa quantos tiros ele dispare ou quantos bandidos ele despache com suas armas. Mas, quando o mestre decide que as armas de Calibre ficam sem munição no meio de um tiroteio, o jogador ganha um ponto de vitória pela complicação, forçando o herói a bolar um novo plano de ação, e rápido!</p>
            	</article>
			</div>
		</>
	},
	{
		id: 11057,
		name: "Inconstante (5 usos)",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito Inconstante não funciona o tempo todo. Você tem cinco usos em que seu efeito funciona normalmente, então ele deixa de funcionar por completo até que você possa se "recuperar" de alguma forma (veja a falha Dissipação para mais sobre isso). O mestre pode permitir que você gaste um ponto de vitória para recuperar automaticamente um poder Inconstante usado.</p>

		<div className='behindTheMask'> 
			<header>Recarregando e Reiniciando</header>
			<article>
				<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
				<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Calibre, um vigilante com arma em punho, tem uma variedade de armas (adquiridas via a vantagem Equipamento). No geral, ele tem munição suficiente para não se preocupar, não importa quantos tiros ele dispare ou quantos bandidos ele despache com suas armas. Mas, quando o mestre decide que as armas de Calibre ficam sem munição no meio de um tiroteio, o jogador ganha um ponto de vitória pela complicação, forçando o herói a bolar um novo plano de ação, e rápido!</p>
			</article>
		</div>`,
		descriptionElement: <>
			<p>Um efeito Inconstante não funciona o tempo todo. Você tem cinco usos em que seu efeito funciona normalmente, então ele deixa de funcionar por completo até que você possa se "recuperar" de alguma forma (veja a falha Dissipação para mais sobre isso). O mestre pode permitir que você gaste um ponto de vitória para recuperar automaticamente um poder Inconstante usado.</p>

			<div className='behindTheMask'> 
            	<header>Recarregando e Reiniciando</header>
            	<article>
					<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
					<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> Calibre, um vigilante com arma em punho, tem uma variedade de armas (adquiridas via a vantagem Equipamento). No geral, ele tem munição suficiente para não se preocupar, não importa quantos tiros ele dispare ou quantos bandidos ele despache com suas armas. Mas, quando o mestre decide que as armas de Calibre ficam sem munição no meio de um tiroteio, o jogador ganha um ponto de vitória pela complicação, forçando o herói a bolar um novo plano de ação, e rápido!</p>
            	</article>
			</div>
		</>
	},
	{
		id: 11012,
		name: "Incontrolável",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você não tem controle de um efeito com esta falha. O mestre é quem decide quando e como seu efeito funciona (em essência, tornando-o uma ferramenta de trama). Esta falha é mais adequada para poderes misteriosos fora do controle do jogador ou para efeitos com os quais o mestre e sente mais à vontade de ter sob seu controle direto.</p>`,
		descriptionElement: <>
			<p>Você não tem controle de um efeito com esta falha. O mestre é quem decide quando e como seu efeito funciona (em essência, tornando-o uma ferramenta de trama). Esta falha é mais adequada para poderes misteriosos fora do controle do jogador ou para efeitos com os quais o mestre e sente mais à vontade de ter sob seu controle direto.</p>
		</>
	},
	{
		id: 11013,
		name: "Impreciso",
		extra: false,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito com esta falha é difícil de controlar ou completamente impreciso. Cada graduação impõe uma penalidade de –2 nos testes de ataque com o efeito.</p>`,
		descriptionElement: <>
			<p>Um efeito com esta falha é difícil de controlar ou completamente impreciso. Cada graduação impõe uma penalidade de –2 nos testes de ataque com o efeito.</p>
		</>
	},
	{
		id: 11014,
		name: "Limitado",
		extra: false,
		flat: false, 
		rank: 1,
		ranked: true,
		maxRank: 2,
		hasTrait: true,
		exclusive: false,
		description: `<p>Um efeito com esta falha não é eficaz o tempo todo. Poderes limitados se dividem em dois tipos: aqueles utilizáveis apenas em certas situações, e aqueles utilizáveis apenas em certas coisas. Por exemplo, Utilizável Apenas Quando Cantando Alto, Apenas Quando Voando, Apenas em Homens (ou Mulheres), Apenas contra Fogo, Não Utilizável em Coisas Amarelas e assim por diante. Como regra geral, o efeito deve perder mais ou menos metade de sua utilidade para se qualificar para este modificador. Qualquer coisa menos limitante é mais bem tratada como uma complicação ocasional.</p>`,
		descriptionElement: <>
			<p>Um efeito com esta falha não é eficaz o tempo todo. Poderes limitados se dividem em dois tipos: aqueles utilizáveis apenas em certas situações, e aqueles utilizáveis apenas em certas coisas. Por exemplo, Utilizável Apenas Quando Cantando Alto, Apenas Quando Voando, Apenas em Homens (ou Mulheres), Apenas contra Fogo, Não Utilizável em Coisas Amarelas e assim por diante. Como regra geral, o efeito deve perder mais ou menos metade de sua utilidade para se qualificar para este modificador. Qualquer coisa menos limitante é mais bem tratada como uma complicação ocasional.</p>
		</>
	},
	// {
	// 	id: 11015,
	// 	name: "Limitado a Resistência",
	// 	extra: false,
	// 	flat: false, 
	// 	ranked: false,
	// 	rank: 1,
	// 	maxRank: 1,
	// 	hasTrait: false,
	// 	exclusive: true,
	// description: ``,
	// 	descriptionElement: <>
	// 		<p>As graduações de um efeito com esta falha se limitam a aumentar a classe de dificuldade de teste de resistência do efeito apenas e não aumentam qualquer outro aspecto do efeito. Este efeito não se aplica a efeitos — como uma aflição ou Dano — onde o grau de falha de um teste de resistência determina o resultado. É destinado principalmente para efeitos não ofensivos com o modificador de Ataque, como o Teletransporte de ataque, onde os graus Limitado à Resistência aumentam a CD do teste mas não afetam o alcance do teleporte, por exemplo.</p>
	// 	</>
	// },
	{
		id: 11016,
		name: "Peculiaridade",
		extra: false,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `<p>Uma Peculiaridade é algum incômodo menor ligado ao efeito, em essência o reverso de uma Característica (veja Característica em Extras). Uma peculiaridade vale, no geral, 2 ou 3 pontos de personagem, e pode ser tão simples quanto uma falha de 1 ponto.</p>
		<p>Como acontece com as Características, o mestre deve garantir que uma Peculiaridade é realmente uma falha embora uma falha menor) e não simplesmente parte dos descritores de um poder. Por exemplo, o fato de que um ataque com o descritor "sônico" não viaja através do vácuo não é uma Peculiaridade, mas simplesmente parte do descritor "sônico" (ainda mais considerando que tal ataque pode ser melhorado por um meio como a água). Por outro lado, um metamorfo incapaz de mudar de cor, ou um telepata incapaz de mentir quando usa Comunicação Mental, têm poderes com Peculiaridades.</p>
		<p>O mestre define a graduação (e, assim, o valor) de qualquer Peculiaridade atribuída a um efeito, baseado em quão problemática ela pode ser, de maneira semelhante a definir as graduações da vantagem Benefício e do efeito Característica (vejas essas características para detalhes.</p>`,
		descriptionElement: <>
			<p>Uma Peculiaridade é algum incômodo menor ligado ao efeito, em essência o reverso de uma Característica (veja Característica em Extras). Uma peculiaridade vale, no geral, 2 ou 3 pontos de personagem, e pode ser tão simples quanto uma falha de 1 ponto.</p>
			<p>Como acontece com as Características, o mestre deve garantir que uma Peculiaridade é realmente uma falha embora uma falha menor) e não simplesmente parte dos descritores de um poder. Por exemplo, o fato de que um ataque com o descritor "sônico" não viaja através do vácuo não é uma Peculiaridade, mas simplesmente parte do descritor "sônico" (ainda mais considerando que tal ataque pode ser melhorado por um meio como a água). Por outro lado, um metamorfo incapaz de mudar de cor, ou um telepata incapaz de mentir quando usa Comunicação Mental, têm poderes com Peculiaridades.</p>
			<p>O mestre define a graduação (e, assim, o valor) de qualquer Peculiaridade atribuída a um efeito, baseado em quão problemática ela pode ser, de maneira semelhante a definir as graduações da vantagem Benefício e do efeito Característica (vejas essas características para detalhes.</p>
		</>
	},
	{
		id: 11017,
		name: "Perceptível",
		extra: false,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito contínuo ou permanente com este modificador é perceptível de alguma forma (veja Percebendo Efeitos de Poder em Poderes). Escolha uma forma de exibição do efeito. Por exemplo, Proteção Perceptível pode tomar a forma de placas de armadura ou de um couro grosso, deixando claro que o personagem é mais resistente que o normal.</p>`,
		descriptionElement: <>
			<p>Um efeito contínuo ou permanente com este modificador é perceptível de alguma forma (veja Percebendo Efeitos de Poder em Poderes). Escolha uma forma de exibição do efeito. Por exemplo, Proteção Perceptível pode tomar a forma de placas de armadura ou de um couro grosso, deixando claro que o personagem é mais resistente que o normal.</p>
		</>
	},
	{
		id: 11018,
		name: "Permanente",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>A duração de um efeito contínuo com esta falha se torna permanente. Ele não pode ser desligado, e está sempre ligado como padrão. Caso alguma força externa — normalmente o efeito Nulificar — consiga desligá-lo, ele volta a ser ativado na próxima oportunidade. Além disso, você não pode melhorar um efeito permanente usando esforço extra.</p>
		<p>Efeitos permanentes podem ser inconvenientes algumas vezes (incluindo-se aí coisas como ficar permanentemente intangível ou com 8 metros de altura o tempo todo); isso está incluído no valor desta falha.</p>`,
		descriptionElement: <>
			<p>A duração de um efeito contínuo com esta falha se torna permanente. Ele não pode ser desligado, e está sempre ligado como padrão. Caso alguma força externa — normalmente o efeito Nulificar — consiga desligá-lo, ele volta a ser ativado na próxima oportunidade. Além disso, você não pode melhorar um efeito permanente usando esforço extra.</p>
			<p>Efeitos permanentes podem ser inconvenientes algumas vezes (incluindo-se aí coisas como ficar permanentemente intangível ou com 8 metros de altura o tempo todo); isso está incluído no valor desta falha.</p>
		</>
	},
	{
		id: 11019,
		name: "Personalizado",
		extra: false,
		flat: false, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `<p>Uma falha de poder personalizado que pode ser usado para qualquer fim, reduzindo pontos por graduação.</p>`,
		descriptionElement: <>
			<p>Uma falha de poder personalizado que pode ser usado para qualquer fim, reduzindo pontos por graduação.</p>
		</>
	},
	{
		id: 11020,
		name: "Personalizado",
		extra: false,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: true,
		exclusive: false,
		description: `<p>Uma falha de poder personalizado que pode ser usado para qualquer fim, de custo de pontos fixos.</p>`,
		descriptionElement: <>
			<p>Uma falha de poder personalizado que pode ser usado para qualquer fim, de custo de pontos fixos.</p>
		</>
	},
	{
		id: 11021,
		name: "Removível",
		extra: false,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Efeitos com esta falha podem ser "tirados" de você, impedindo seu acesso aos efeitos até que você os recupere. No geral, isso significa um poder que reside em um objeto, chamado de dispositivo, que outra pessoa pode pegar. Há duas versões diferentes desta falha cobertas nos parágrafos a seguir; o primeiro é Removível e o segundo é Facilmente Removível.</p>
		<p>Um poder removível só pode ser removido quando você está tanto atordoado quanto indefeso, em essência incapaz de resistir, e não pode ser removido durante o tempo de ação. Isso significa que os oponentes em geral só podem remover o poder depois de derrotá-lo (deixando-o incapacitado) ou através de algum tipo de plano por trás do conflito, como uma trama para invadir seu quartel general e roubar o dispositivo mantido lá, por exemplo.</p>
		<p>Um poder facilmente removível pode ser roubado com uma ação desarmar ou agarrar (veja o Ação & Aventura, no livro base). Isso normalmente representa um dispositivo carregado nas mãos (como uma arma, varinha ou controle remoto) ou vestido (como um chapéu ou capa).</p>
		
		<h2>Valor em Pontos de Removível</h2>
		<p>Removível se aplica a poderes como um todo e não a efeitos individuais, embora possa se aplicar a um poder com apenas um efeito. A falha vale –1 ponto (–2 pontos para Facilmente Removível) para cada 5 pontos de personagem no custo final do poder, depois de aplicar todos os extras e falhas a seus efeitos.</p>
		<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> a armadura Ultrafuzileiro concede a Verônica certa quantidade de efeitos, incluindo Dano, Força Aumentada, Voo, Proteção e Sentidos. O custo total em pontos de personagem de todos os efeitos da armadura é de 98 pontos, incluindo extras e falhas aplicadas a esses efeitos. O resultado de dividir o custo total por 5 é 20. Então, a falha Removível reduz o custo da armadura Ultrafuzileiro em 20 pontos, de 98 para 78 pontos de personagem. No entanto, a armadura pode ser roubada, desabilitada, e assim por diante, e o jogador não recebe pontos de vitória por uma complicação quando isso acontece devido à natureza da falha.</p>

		<h2>Removível e Dano</h2>
		<p>Dispositivos removíveis podem ser danificados, possivelmente até mesmo destruídos (veja a descrição do efeito Dano para detalhes). Enquanto o personagem tiver pontos de personagem investidos no dispositivo, ele pode ser consertado em algum momento. Isso normalmente exige tempo entre aventuras, talvez até mesmo uma aventura especial para encontrar certas partes raras, ajuda especializada, ou outros componentes.</p>
		<p>Para uma redução permanente de 1 ponto no valor da falha Removível, você pode definir um dispositivo como Indestrutível. Ele ainda pode ser roubado, mas não pode ser danificado nem destruído, exceto como uma complicação imposta pelo mestre (concedendo ao jogador um ponto de vitória, como sempre). Essa redução pode diminuir o valor da falha para 0, em cujo caso o personagem não ganha pontos de personagem pelo dispositivo.</p>

		<h2>Removível e Complicações</h2>
		<p>A perda temporária de um poder removível não constitui uma complicação, não mais do que o resultado de qualquer outra falha. Você pode ter um dispositivo ou objeto de poder como descritor sem esta falha, caso assim desejar, em cujo caso o poder não pode ser removido nem retirado de você sem uma complicação aplicada pelo mestre (concedendo a você um ponto de vitória) ou o uso de um efeito como Nulificar, que tem condições predefinidas de recuperação.</p>

		<div className='behindTheMask'> 
			<header>Por Trás da Máscara: Removível e Equipamento</header>
			<article>
				<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
				<p>Itens fornecidos pela vantagem Equipamento (veja o Apetrechos & Equipamento, no livro base) são, na prática, efeitos e outras características com a falha Facilmente Removível, juntamente com as outras limitações descritas no Apetrechos & Equipamento, resultando em uma redução de –4 pontos por 5 pontos de personagem do custo final. Assim, a vantagem Equipamento fornece 5 pontos de equipamento por graduação (1 ponto de personagem).</p>
			</article>
		</div>`,
		descriptionElement: <>
			<p>Efeitos com esta falha podem ser "tirados" de você, impedindo seu acesso aos efeitos até que você os recupere. No geral, isso significa um poder que reside em um objeto, chamado de dispositivo, que outra pessoa pode pegar. Há duas versões diferentes desta falha cobertas nos parágrafos a seguir; o primeiro é Removível e o segundo é Facilmente Removível.</p>
			<p>Um poder removível só pode ser removido quando você está tanto atordoado quanto indefeso, em essência incapaz de resistir, e não pode ser removido durante o tempo de ação. Isso significa que os oponentes em geral só podem remover o poder depois de derrotá-lo (deixando-o incapacitado) ou através de algum tipo de plano por trás do conflito, como uma trama para invadir seu quartel general e roubar o dispositivo mantido lá, por exemplo.</p>
			<p>Um poder facilmente removível pode ser roubado com uma ação desarmar ou agarrar (veja o Ação & Aventura, no livro base). Isso normalmente representa um dispositivo carregado nas mãos (como uma arma, varinha ou controle remoto) ou vestido (como um chapéu ou capa).</p>
			
			<h2>Valor em Pontos de Removível</h2>
			<p>Removível se aplica a poderes como um todo e não a efeitos individuais, embora possa se aplicar a um poder com apenas um efeito. A falha vale –1 ponto (–2 pontos para Facilmente Removível) para cada 5 pontos de personagem no custo final do poder, depois de aplicar todos os extras e falhas a seus efeitos.</p>
			<p style={{fontStyle: 'italic'}}><b>Exemplo:</b> a armadura Ultrafuzileiro concede a Verônica certa quantidade de efeitos, incluindo Dano, Força Aumentada, Voo, Proteção e Sentidos. O custo total em pontos de personagem de todos os efeitos da armadura é de 98 pontos, incluindo extras e falhas aplicadas a esses efeitos. O resultado de dividir o custo total por 5 é 20. Então, a falha Removível reduz o custo da armadura Ultrafuzileiro em 20 pontos, de 98 para 78 pontos de personagem. No entanto, a armadura pode ser roubada, desabilitada, e assim por diante, e o jogador não recebe pontos de vitória por uma complicação quando isso acontece devido à natureza da falha.</p>

			<h2>Removível e Dano</h2>
			<p>Dispositivos removíveis podem ser danificados, possivelmente até mesmo destruídos (veja a descrição do efeito Dano para detalhes). Enquanto o personagem tiver pontos de personagem investidos no dispositivo, ele pode ser consertado em algum momento. Isso normalmente exige tempo entre aventuras, talvez até mesmo uma aventura especial para encontrar certas partes raras, ajuda especializada, ou outros componentes.</p>
			<p>Para uma redução permanente de 1 ponto no valor da falha Removível, você pode definir um dispositivo como Indestrutível. Ele ainda pode ser roubado, mas não pode ser danificado nem destruído, exceto como uma complicação imposta pelo mestre (concedendo ao jogador um ponto de vitória, como sempre). Essa redução pode diminuir o valor da falha para 0, em cujo caso o personagem não ganha pontos de personagem pelo dispositivo.</p>

			<h2>Removível e Complicações</h2>
			<p>A perda temporária de um poder removível não constitui uma complicação, não mais do que o resultado de qualquer outra falha. Você pode ter um dispositivo ou objeto de poder como descritor sem esta falha, caso assim desejar, em cujo caso o poder não pode ser removido nem retirado de você sem uma complicação aplicada pelo mestre (concedendo a você um ponto de vitória) ou o uso de um efeito como Nulificar, que tem condições predefinidas de recuperação.</p>

			<div className='behindTheMask'> 
            	<header>Por Trás da Máscara: Removível e Equipamento</header>
            	<article>
					<p>Uma aplicação possível da falha Inconstante é refletir armas ou equipamento que ocasionalmente ficam sem munição, "emperram" ou "travam" e devem ser recarregados ou reiniciados de alguma forma. Ela só se aplica realmente a efeitos onde isso acontece com alguma frequência, como dado na descrição da falha Inconstante. Altas capacidades de munição e de combustível, que só de vez em quando acabam ou atrapalham o personagem, são mais bem tratadas como descritores e complicações ocasionais quando realmente se mostram problemáticas.</p>
					<p>Itens fornecidos pela vantagem Equipamento (veja o Apetrechos & Equipamento, no livro base) são, na prática, efeitos e outras características com a falha Facilmente Removível, juntamente com as outras limitações descritas no Apetrechos & Equipamento, resultando em uma redução de –4 pontos por 5 pontos de personagem do custo final. Assim, a vantagem Equipamento fornece 5 pontos de equipamento por graduação (1 ponto de personagem).</p>
            	</article>
			</div>
		</>
	},
	{
		id: 11022,
		name: "Resistível",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Quando aplicado a um efeito que normalmente não permite um teste de salvamento, esta falha concede um. Escolha a defesa quando a falha for aplicada. Uma vez que efeitos que funcionam sobre outras pessoas permitem um teste de salvamento por definição, isso quase sempre se aplica a efeitos pessoais que permitem que alguém interagindo com eles evite o efeito no caso de um teste bem-sucedido.</p>
		<p>Por exemplo, um efeito de defesa Aparar Aumentado pode refletir a leitura da mente do alvo para antecipar e evitar seus ataques. Isso permite um teste de salvamento de Vontade para evitar o efeito, negando a você o bônus de defesa contra o oponente (e aplicando esta falha ao efeito). Da mesma forma, seu efeito Camuflagem pode ser ilusório em vez de uma verdadeira transformação física, permitindo um teste de salvamento de Vontade para ver através dele. Um efeito de Proteção sustentado pode ser algum tipo de "campo cinético" que permite que um atacante faça um teste de salvamento de Fortitude para sobrepujá-lo.</p>
		<p>Quando aplicado a um efeito que normalmente já permite teste de salvamento, esta falha concede um teste de salvamento adicional, que pode ser o mesmo, ou outro diferente. O alvo faz os dois testes de salvamento e aplica o melhor dos dois para determinar o resultado do efeito.</p>
		<p>Por exemplo, um efeito de Dano pode envolver lâminas giratórias que um oponente pode driblar com um teste de salvamento de Esquiva bem-sucedido, evitando a necessidade de um teste de Resistência contra o dano. De maneira semelhante, um efeito de Enfraquecer baseado em um dardo envenenado pode adicionar um teste de Resistência para verificar se o dardo penetra a pele do alvo além do teste normal de Fortitude contra o efeito.</p>`,
		descriptionElement: <>
			<p>Quando aplicado a um efeito que normalmente não permite um teste de salvamento, esta falha concede um. Escolha a defesa quando a falha for aplicada. Uma vez que efeitos que funcionam sobre outras pessoas permitem um teste de salvamento por definição, isso quase sempre se aplica a efeitos pessoais que permitem que alguém interagindo com eles evite o efeito no caso de um teste bem-sucedido.</p>
			<p>Por exemplo, um efeito de defesa Aparar Aumentado pode refletir a leitura da mente do alvo para antecipar e evitar seus ataques. Isso permite um teste de salvamento de Vontade para evitar o efeito, negando a você o bônus de defesa contra o oponente (e aplicando esta falha ao efeito). Da mesma forma, seu efeito Camuflagem pode ser ilusório em vez de uma verdadeira transformação física, permitindo um teste de salvamento de Vontade para ver através dele. Um efeito de Proteção sustentado pode ser algum tipo de "campo cinético" que permite que um atacante faça um teste de salvamento de Fortitude para sobrepujá-lo.</p>
			<p>Quando aplicado a um efeito que normalmente já permite teste de salvamento, esta falha concede um teste de salvamento adicional, que pode ser o mesmo, ou outro diferente. O alvo faz os dois testes de salvamento e aplica o melhor dos dois para determinar o resultado do efeito.</p>
			<p>Por exemplo, um efeito de Dano pode envolver lâminas giratórias que um oponente pode driblar com um teste de salvamento de Esquiva bem-sucedido, evitando a necessidade de um teste de Resistência contra o dano. De maneira semelhante, um efeito de Enfraquecer baseado em um dardo envenenado pode adicionar um teste de Resistência para verificar se o dardo penetra a pele do alvo além do teste normal de Fortitude contra o efeito.</p>
		</>
	},
	{
		id: 11023,
		name: "Retroalimentação",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você sofre dano quando uma manifestação de seu efeito sofre dano. Esta falha se aplica apenas a efeitos com manifestações físicas (ou aparentemente físicas), como Criar, Ilusão, ou Invocar, por exemplo. Caso a manifestação de seu poder sofra dano, faça um teste de salvamento contra a graduação de dano do ataque, usando a graduação de seu efeito como bônus no teste de salvamento. Por exemplo, caso a manifestação de um efeito de graduação 10 seja atacado por dano 12, você deve fazer um teste de salvamento contra dano 12 com um bônus de 10 (a graduação do efeito) no lugar de sua Resistência normal.</p>`,
		descriptionElement: <>
			<p>Você sofre dano quando uma manifestação de seu efeito sofre dano. Esta falha se aplica apenas a efeitos com manifestações físicas (ou aparentemente físicas), como Criar, Ilusão, ou Invocar, por exemplo. Caso a manifestação de seu poder sofra dano, faça um teste de salvamento contra a graduação de dano do ataque, usando a graduação de seu efeito como bônus no teste de salvamento. Por exemplo, caso a manifestação de um efeito de graduação 10 seja atacado por dano 12, você deve fazer um teste de salvamento contra dano 12 com um bônus de 10 (a graduação do efeito) no lugar de sua Resistência normal.</p>
		</>
	},
];

// 5001
const _AfflictionModifiers: ListedModifier[] = [
	{
		id: 500101, //10038,
		name: "Condição Extra",
		extra: true,
		flat: false, 
		ranked: true,
		rank: 1,
		maxRank: 3,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Aflição impõe uma condição adicional por grau de sucesso. Com uma aplicação desse extra, sua Aflição ganha uma condição adicional por grau de sucesso. Então, com uma aplicação deste extra, sua Aflição impõe duas condições- tal como Tonto e Impedido, ou Comprometido e Vulnerável- em vez de apenas uma. Com duas aplicações deste extra, impõe três condições e assim vai. Como condições mutuamente incompatíveis são geralmente gastas, Aflição com este Extra geralmente tem a falha Grau Limitado junta.</p>`,
		descriptionElement: <>
			<p>Sua Aflição impõe uma condição adicional por grau de sucesso. Com uma aplicação desse extra, sua Aflição ganha uma condição adicional por grau de sucesso. Então, com uma aplicação deste extra, sua Aflição impõe duas condições- tal como Tonto e Impedido, ou Comprometido e Vulnerável- em vez de apenas uma. Com duas aplicações deste extra, impõe três condições e assim vai. Como condições mutuamente incompatíveis são geralmente gastas, Aflição com este Extra geralmente tem a falha Grau Limitado junta.</p>
		</>
	},
	{
		id: 500102,// 10039,
		name: "Condição Variável",
		extra: true,
		flat: false, 
		ranked: true,
		rank: 1,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito de Aflição com este modificador pode variar as condições que impõe. Escolha as condições quando a Aflição for usada em vez de quando o efeito é adquirido. A Aflição ainda é limitada ao seu grau de efeito causado no alvo a não ser se tiver o modificador Cumulativo também.</p>
		<p><b> +2 por graduação. +1 por graduação se for apenas um grau de Aflição for Variável (primeiro, segundo ou terceiro), escolhido quando este efeito é comprado.</b></p>`,
		descriptionElement: <>
			<p>Um efeito de Aflição com este modificador pode variar as condições que impõe. Escolha as condições quando a Aflição for usada em vez de quando o efeito é adquirido. A Aflição ainda é limitada ao seu grau de efeito causado no alvo a não ser se tiver o modificador Cumulativo também.</p>
			<p><b> +2 por graduação. +1 por graduação se for apenas um grau de Aflição for Variável (primeiro, segundo ou terceiro), escolhido quando este efeito é comprado.</b></p>
		</>
	},
	{
		id: 500103,// 10040,
		name: "Cumulativo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Normalmente, Aflição não tem efeito cumulativo no mesmo alvo, então conseguindo dois resultados de um grau, uma após o outro, não tem mais do que o efeito de um grau no alvo; você tem que conseguir um grau maior com mais um ataque para substituir o resultado inicial. Aflição Cumulativa adiciona graus maiores para os existentes. Por exemplo, se acertar o inimigo e impor a condição Vulnerável (um grau) e então atacar novamente e conseguir um grau de efeito novamente, você impõe um segundo grau.</p>`,
		descriptionElement: <>
			<p>Normalmente, Aflição não tem efeito cumulativo no mesmo alvo, então conseguindo dois resultados de um grau, uma após o outro, não tem mais do que o efeito de um grau no alvo; você tem que conseguir um grau maior com mais um ataque para substituir o resultado inicial. Aflição Cumulativa adiciona graus maiores para os existentes. Por exemplo, se acertar o inimigo e impor a condição Vulnerável (um grau) e então atacar novamente e conseguir um grau de efeito novamente, você impõe um segundo grau.</p>
		</>
	},
	{
		id: 500104,// 10041,
		name: "Progressivo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 2,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador causa a Aflição de aumentar incrementalmente sem necessidade de esforço do personagem. Se seu alvo falha no teste de Resistência no fim da Aflição, o efeito não apenas persiste, como o efeito aumenta por um grau! Então se o alvo afetado pelo primeiro grau de uma Aflição Progressiva que falha em resistir, segue para o segundo grau no início de sua próxima rodada. Um teste com sucesso contra a Aflição acaba com o efeito como normalmente.</p>`,
		descriptionElement: <>
			<p>Este modificador causa a Aflição de aumentar incrementalmente sem necessidade de esforço do personagem. Se seu alvo falha no teste de Resistência no fim da Aflição, o efeito não apenas persiste, como o efeito aumenta por um grau! Então se o alvo afetado pelo primeiro grau de uma Aflição Progressiva que falha em resistir, segue para o segundo grau no início de sua próxima rodada. Um teste com sucesso contra a Aflição acaba com o efeito como normalmente.</p>
		</>
	},
	{
		id: 500105,// 11024,
		name: "Grau Limitado",
		extra: false,
		flat: false, 
		ranked: true,
		rank: 1,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Aflição é limitada a não mais que dois graus do efeito. Com duas aplicações, é limitada a um grau do efeito.</p>`,
		descriptionElement: <>
			<p>Sua Aflição é limitada a não mais que dois graus do efeito. Com duas aplicações, é limitada a um grau do efeito.</p>
		</>
	},
	{
		id: 500106,//11025,
		name: "Limitado a Terceiro Grau",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>O modificador Grau Limitado (acima) pode também limitar o efeito para apenas o terceiro grau; os dois primeiros graus são apenas "espaços reservados" para determinar quando o terceiro grau é alcançado, mas não impõe condições, tal como uma aflição que transforma o alvo no terceiro grau, mas não tem efeitos antes disso. Para Aflições não-cumulativas, isso significa que se o efeito não gerar o terceiro grau no salvamento inicial, o efeito falha.</p>`,
		descriptionElement: <>
			<p>O modificador Grau Limitado (acima) pode também limitar o efeito para apenas o terceiro grau; os dois primeiros graus são apenas "espaços reservados" para determinar quando o terceiro grau é alcançado, mas não impõe condições, tal como uma aflição que transforma o alvo no terceiro grau, mas não tem efeitos antes disso. Para Aflições não-cumulativas, isso significa que se o efeito não gerar o terceiro grau no salvamento inicial, o efeito falha.</p>
		</>
	},
	{
		id: 500107,//11026,
		name: "Recuperação Instantânea",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Similar ao feito Reversível, o alvo de uma Aflição com esse modificador se recupera automaticamente, sem necessidade de teste, no final de sua rodada em qual a duração acaba. Então, por exemplo, Aflição instantânea dura uma rodada, enquanto uma Aflição Sustentada dura enquanto não for mais mantida.</p>`,
		descriptionElement: <>
			<p>Similar ao feito Reversível, o alvo de uma Aflição com esse modificador se recupera automaticamente, sem necessidade de teste, no final de sua rodada em qual a duração acaba. Então, por exemplo, Aflição instantânea dura uma rodada, enquanto uma Aflição Sustentada dura enquanto não for mais mantida.</p>
		</>
	},
];

// Camuflagem
const _ConcealmentModifiers: ListedModifier[] = [
	{
		id: 500401,// 11027,
		name: "Mesclar",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você se mescla com os arredores. Sua Camuflagem não funciona se você se mover mais rápido que sua graduação de velocidade terrestre –1.</p>`,
		descriptionElement: <>
			<p>Você se mescla com os arredores. Sua Camuflagem não funciona se você se mover mais rápido que sua graduação de velocidade terrestre –1.</p>
		</>
	},
	{
		id: 500402,// 11028,
		name: "Parcial",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Seu efeito concede apenas camuflagem parcial, em vez de total.</p>`,
		descriptionElement: <>
			<p>Seu efeito concede apenas camuflagem parcial, em vez de total.</p>
		</>
	},
	{
		id: 500403,// 11029,
		name: "Passiva",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua camuflagem dura apenas até que você faça algo que exija um teste de ataque ou de efeito, quando então para de funcionar até ser reativada (o que você pode fazer na rodada seguinte).</p>`,
		descriptionElement: <>
			<p>Sua camuflagem dura apenas até que você faça algo que exija um teste de ataque ou de efeito, quando então para de funcionar até ser reativada (o que você pode fazer na rodada seguinte).</p>
		</>
	},
];

// Comunicação: 5008
const _CommunicationModifier: ListedModifier[] = [
	{
		id: 500801, // 10121,
		name: "Área",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode transmitir para todos os lados, mirando todos os recipientes dentro de seu alcance de uma vez só. Perceba que este extra só é necessário para se comunicar com todos dentro de uma área ampla de uma vez só; uma vez que usar e manter Comunicação são ações livres, o mestre pode permitir que um comunicador estabeleça e mantenha contato com múltiplos receptores diferentes — como membros de uma mesma equipe — na mesma rodada.</p>`,
		descriptionElement: <>
			<p>Você pode transmitir para todos os lados, mirando todos os recipientes dentro de seu alcance de uma vez só. Perceba que este extra só é necessário para se comunicar com todos dentro de uma área ampla de uma vez só; uma vez que usar e manter Comunicação são ações livres, o mestre pode permitir que um comunicador estabeleça e mantenha contato com múltiplos receptores diferentes — como membros de uma mesma equipe — na mesma rodada.</p>
		</>
	},
	{
		id: 500802, // 10042,
		name: "Rápido",
		extra: true,
		flat: true, 
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Comunicação ocorre 10 vezes mais rápido que a fala normal. Cada graduação adicional aumenta a velocidade da comunicação em um fator de 10. Isto é útil para ligações de computador de alta velocidade, compreensão psíquica profunda, e assim por diante.</p>`,
		descriptionElement: <>
			<p>Sua Comunicação ocorre 10 vezes mais rápido que a fala normal. Cada graduação adicional aumenta a velocidade da comunicação em um fator de 10. Isto é útil para ligações de computador de alta velocidade, compreensão psíquica profunda, e assim por diante.</p>
		</>
	},
];

// Crescimento: 5010
const _GrowthModifier: ListedModifier[] = [
	{
		id: 501001, // 10087,
		name: "Densidade",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Em vez de aumentar seu tamanho, você aumenta apenas sua massa, se tornando mais denso, e então mais forte e mais resistente, sem mudar o tamanho. Isso remove as seguintes modificações: defesas ativas (Esquiva e Aparar), testes de Intimidação e graduação de Tamanho. Apenas as graduações de Força, Vigor e Massa aumentam. A velocidade diminui: -1 de velocidade a cada 4 graduações.</p>
		<p>Os mestres devem impor as limitações significativas do aumento da massa do personagem; um personagem com 10 graduações de Densidade aumentada pesa 100 toneladas! Poucas estruturas convencionais, se houver, suportarão o peso do personagem.</p>`,
		descriptionElement: <>
			<p>Em vez de aumentar seu tamanho, você aumenta apenas sua massa, se tornando mais denso, e então mais forte e mais resistente, sem mudar o tamanho. Isso remove as seguintes modificações: defesas ativas (Esquiva e Aparar), testes de Intimidação e graduação de Tamanho. Apenas as graduações de Força, Vigor e Massa aumentam. A velocidade diminui: -1 de velocidade a cada 4 graduações.</p>
			<p>Os mestres devem impor as limitações significativas do aumento da massa do personagem; um personagem com 10 graduações de Densidade aumentada pesa 100 toneladas! Poucas estruturas convencionais, se houver, suportarão o peso do personagem.</p>
		</>
	},
	{
		id: 501002, // 10122,
		name: "Proteção em vez de Vigor",
		extra: true,
		flat: false,
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Com esse Extra, as graduações de Crescimento vão ser somadas apenas em Proteção, em vez de Vigor. Isso serve para personagens Constructos e/ou Trajes de Armadura.</p>`,
		descriptionElement: <>
			<p>Com esse Extra, as graduações de Crescimento vão ser somadas apenas em Proteção, em vez de Vigor. Isso serve para personagens Constructos e/ou Trajes de Armadura.</p>
		</>
	},
	{
		id: 501003, // 11030,
		name: "Somente Aumentar Tamanho",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 2,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você não ganha graduações em Força e Vigor com aumento de Crescimento. Os modificadores para Esquiva, Aparar, Intimidação e Tamanho ainda são aplicados.</p>`,
		descriptionElement: <>
			<p>Você não ganha graduações em Força e Vigor com aumento de Crescimento. Os modificadores para Esquiva, Aparar, Intimidação e Tamanho ainda são aplicados.</p>
		</>
	},
];

// Criar: 5011
const _CreateModifiers: ListedModifier[] = [
	{
		id:  501101, // 10043,
		name: "Amarrar",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você tem uma conexão com seus objetos criados, que permite que você use sua Força para movê-los (desde que seja forte o suficiente para fazê-lo).</p>`,
		descriptionElement: <>
			<p>Você tem uma conexão com seus objetos criados, que permite que você use sua Força para movê-los (desde que seja forte o suficiente para fazê-lo).</p>
		</>
	},
	{
		id:  501102, // 10044,
		name: "Estacionário",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Seus objetos criados jazem imóveis no ar. Eles resistem a serem movidos com uma graduação de Força igual à graduação do efeito. A menos que tenha o extra Amarrar ou o extra Móvel, você também não consegue mover seus objetos criados uma vez que eles tenham sido posicionados.</p>`,
		descriptionElement: <>
			<p>Seus objetos criados jazem imóveis no ar. Eles resistem a serem movidos com uma graduação de Força igual à graduação do efeito. A menos que tenha o extra Amarrar ou o extra Móvel, você também não consegue mover seus objetos criados uma vez que eles tenham sido posicionados.</p>
		</>
	},
	{
		id:  501103, // 10045,
		name: "Inato",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Criar Contínuo ou Permanente, com este modificador, faz com que os objetos não possam ser nulificados; em essência, eles são objetos "reais" para todos os propósitos (embora possam ser "desfeitos" à vontade, a menos que o efeito também seja permanente).</p>`,
		descriptionElement: <>
			<p>Criar Contínuo ou Permanente, com este modificador, faz com que os objetos não possam ser nulificados; em essência, eles são objetos "reais" para todos os propósitos (embora possam ser "desfeitos" à vontade, a menos que o efeito também seja permanente).</p>
		</>
	},
	{
		id:  501104, // 10046,
		name: "Móvel",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode mover objetos criados por aí com um efeito Mover Objeto à sua graduação em Criar (veja Mover Objetos).</p>`,
		descriptionElement: <>
			<p>Você pode mover objetos criados por aí com um efeito Mover Objeto à sua graduação em Criar (veja Mover Objetos).</p>
		</>
	},
	{
		id:  501105, // 10047,
		name: "Seletivo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode tornar seus objetos criados em seletivamente "transparentes" a ataques, bloqueando alguns enquanto permitem que outros (os seus ataques e os de seus aliados, por exemplo) passem por eles. Você também pode tornar seus objetos em seletivamente sólidos a algumas criaturas e intangíveis para outras, permitindo que uma pessoa atravesse uma parede criada, enquanto bloqueia outra. Mudar a natureza seletiva de um objeto é uma ação livre; objetos criados de maneira permanente não podem ter sua seletividade alterada uma vez que tenham sido criados.</p>`,
		descriptionElement: <>
			<p>Você pode tornar seus objetos criados em seletivamente "transparentes" a ataques, bloqueando alguns enquanto permitem que outros (os seus ataques e os de seus aliados, por exemplo) passem por eles. Você também pode tornar seus objetos em seletivamente sólidos a algumas criaturas e intangíveis para outras, permitindo que uma pessoa atravesse uma parede criada, enquanto bloqueia outra. Mudar a natureza seletiva de um objeto é uma ação livre; objetos criados de maneira permanente não podem ter sua seletividade alterada uma vez que tenham sido criados.</p>
		</>
	},
	{
		id:  501106, // 11031,
		name: "Proporcional",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Seus objetos criados têm uma graduação total de volume mais Resistência igual à sua graduação de Criar, em vez de tanto volume quanto Resistência até à sua graduação. Então, você pode criar um objeto com graduação de volume 0 e Resistência igual à sua graduação de Criar, ou vice-versa, ou qualquer meio-termo, desde que a soma total das duas graduações não exceda sua graduação em Criar.</p>`,
		descriptionElement: <>
			<p>Seus objetos criados têm uma graduação total de volume mais Resistência igual à sua graduação de Criar, em vez de tanto volume quanto Resistência até à sua graduação. Então, você pode criar um objeto com graduação de volume 0 e Resistência igual à sua graduação de Criar, ou vice-versa, ou qualquer meio-termo, desde que a soma total das duas graduações não exceda sua graduação em Criar.</p>
		</>
	},
];

// Cura: 5012
const _HealingModifiers: ListedModifier[] = [
	{
		id: 501201, // 10048,
		name: "Ação",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este extra reduz a ação exigida para usar Cura. Ainda assim, você não pode usar Cura mais de uma vez por turno. Para curar múltiplos alvos de uma vez só, aplique o modificador Área.</p>`,
		descriptionElement: <>
			<p>Este extra reduz a ação exigida para usar Cura. Ainda assim, você não pode usar Cura mais de uma vez por turno. Para curar múltiplos alvos de uma vez só, aplique o modificador Área.</p>
		</>
	},
	{
		id: 501202, // 10049,
		name: "Energizante",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Além de todas as condições de dano, você também pode curar as condições fatigado e exausto: CD 10, um grau de sucesso para fatigado, dois para exausto. Você sofre as condições removidas e não pode usar Cura para eliminar sua própria fatiga (embora ainda possa usar pontos de vitória).</p>`,
		descriptionElement: <>
			<p>Além de todas as condições de dano, você também pode curar as condições fatigado e exausto: CD 10, um grau de sucesso para fatigado, dois para exausto. Você sofre as condições removidas e não pode usar Cura para eliminar sua própria fatiga (embora ainda possa usar pontos de vitória).</p>
		</>
	},
	{
		id: 501203, // 10050,
		name: "Estabilizar",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você é automaticamente bem-sucedido em testes para estabilizar um personagem moribundo.</p>`,
		descriptionElement: <>	
			<p>Você é automaticamente bem-sucedido em testes para estabilizar um personagem moribundo.</p>
		</>
	},
	{
		id: 501204, // 10051,
		name: "Persistente",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Cura pode remover até mesmo efeitos Incuráveis (veja o modificador Incurável).</p>`,
		descriptionElement: <>
			<p>Sua Cura pode remover até mesmo efeitos Incuráveis (veja o modificador Incurável).</p>
		</>
	},
	{
		id: 501205, // 10052,
		name: "Ressurreição",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode restaurar a vida dos mortos! Caso o alvo esteja morto a uma quantidade de minutos menor que sua graduação em Cura, faça um teste de Cura de CD 20. Caso seja bem-sucedido, a condição do paciente se torna incapacitado, como se tivesse acabado de ser estabilizado. Caso o teste falhe, você só pode tentar de novo usando esforço extra.</p>`,
		descriptionElement: <>
			<p>Você pode restaurar a vida dos mortos! Caso o alvo esteja morto a uma quantidade de minutos menor que sua graduação em Cura, faça um teste de Cura de CD 20. Caso seja bem-sucedido, a condição do paciente se torna incapacitado, como se tivesse acabado de ser estabilizado. Caso o teste falhe, você só pode tentar de novo usando esforço extra.</p>
		</>
	},
	{
		id: 501206, // 10053 - ID Repetido
		name: "Restaurador",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Cura pode restaurar pontos de poder removidos pelo efeito Enfraquecer com os descritores apropriados, como ferimento, doença ou veneno. Você restaura uma quantidade de pontos igual à sua graduação na(s) característica(s) afetada(s).</p>`,
		descriptionElement: <>
			<p>Sua Cura pode restaurar pontos de poder removidos pelo efeito Enfraquecer com os descritores apropriados, como ferimento, doença ou veneno. Você restaura uma quantidade de pontos igual à sua graduação na(s) característica(s) afetada(s).</p>
		</>
	},
	{
		id: 501207, // 11032,
		name: "Empático",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Quando cura outra pessoa, você adquire a condição e deve se recuperar dela normalmente. Você pode usar Cura e Regeneração para curar suas próprias condições. Você pode ter o modificador Ressurreição para Cura, mas caso seja bem-sucedido ao usá-la, você morre! Isso pode não ser tão ruim quanto parece caso você tenha Imortalidade...</p>`,
		descriptionElement: <>
			<p>Quando cura outra pessoa, você adquire a condição e deve se recuperar dela normalmente. Você pode usar Cura e Regeneração para curar suas próprias condições. Você pode ter o modificador Ressurreição para Cura, mas caso seja bem-sucedido ao usá-la, você morre! Isso pode não ser tão ruim quanto parece caso você tenha Imortalidade...</p>
		</>
	},
	{
		id: 501208, // 11033,
		name: "Temporário",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Os benefícios de sua Cura são temporários, durando uma hora. O alvo então sofre todas as condições de dano que você curou, o que pode resultar em dano mais severo ou até mesmo na morte.</p>`,
		descriptionElement: <>
			<p>Os benefícios de sua Cura são temporários, durando uma hora. O alvo então sofre todas as condições de dano que você curou, o que pode resultar em dano mais severo ou até mesmo na morte.</p>
		</>
	},
];

// Dano: 5013
const _DamageModifiers: ListedModifier[] = [
	/*, Binding, Breaking, Choking, Concealable, Dangerous, , Disarming,
	Double, Entangling, Grabbing, Grabbing (No Damage), Impressive,
	Personal, Smashing, Tripping, Bane.*/
	{
		id: 501301, // 10053,
		name: "Aura",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>A parte impactante da arma é cercada por uma aura de alguma força ou energia prejudicial (não o mesmo que o poder da Aura de Energia do Livro Básico, no entanto). Em termos de jogo, isso se aplica a um descritor adicional para o dano da arma. Por exemplo, uma espada com uma aura de chama tem o descritor "fogo", enquanto um martelo com uma aura de relâmpago tem o descritor "elétrico" em seu dano, além de contusivo. Este é basicamente apenas um descritor de Dano, mas pode, como os descritores básicos para o tipo de dano, alterar como a arma afetando alguns alvos, como um inimigo vulnerável ao fogo. A aura também pode permitir que o portador execute diferentes façanhas com a arma.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>A parte impactante da arma é cercada por uma aura de alguma força ou energia prejudicial (não o mesmo que o poder da Aura de Energia do Livro Básico, no entanto). Em termos de jogo, isso se aplica a um descritor adicional para o dano da arma. Por exemplo, uma espada com uma aura de chama tem o descritor "fogo", enquanto um martelo com uma aura de relâmpago tem o descritor "elétrico" em seu dano, além de contusivo. Este é basicamente apenas um descritor de Dano, mas pode, como os descritores básicos para o tipo de dano, alterar como a arma afetando alguns alvos, como um inimigo vulnerável ao fogo. A aura também pode permitir que o portador execute diferentes façanhas com a arma.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501302, // 10054,
		name: "Defensiva",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Como a vantagem Defesa Aprimorada, quando você usa a ação defender-se enquanto empunha a arma, você ganha +2 de bônus de circunstância para seus testes de defender-se.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Como a vantagem Defesa Aprimorada, quando você usa a ação defender-se enquanto empunha a arma, você ganha +2 de bônus de circunstância para seus testes de defender-se.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
		
	},
	{
		id: 501303, // 10055,
		name: "Derrubar",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>A arma é efetiva é em ataques de Derrubar (Módulo Básico, página 188), fornece o benefício da vantagem Derrubar Aprimorado: sem penalidade para teste de ataque derrubar, sem ataque de imobilizar oposto, e escolha de qual característica alvo usará para se defender (Acrobacias ou Atletismo).</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>A arma é efetiva é em ataques de Derrubar (Módulo Básico, página 188), fornece o benefício da vantagem Derrubar Aprimorado: sem penalidade para teste de ataque derrubar, sem ataque de imobilizar oposto, e escolha de qual característica alvo usará para se defender (Acrobacias ou Atletismo).</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501304, // 10056,
		name: "Desarme",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Armas Desarmadoras são mais eficazes em derrubar coisas das mãos dos alvos, permitindo tentativas de desarme sejam feitas sem penalidades circunstanciais.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Armas Desarmadoras são mais eficazes em derrubar coisas das mãos dos alvos, permitindo tentativas de desarme sejam feitas sem penalidades circunstanciais.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501305, // 10057,
		name: "Duplo",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma tem duas pontas ou lados e pode ser usada para atacar duas vezes, dividindo o dano da arma (igual modificador Dividido).</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma tem duas pontas ou lados e pode ser usada para atacar duas vezes, dividindo o dano da arma (igual modificador Dividido).</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501306, // 10058,
		name: "Emaranhada",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma provê o benefício da vantagem Prender Arma: se você usar a ação de defender-se enquanto portando a arma e tiver sucesso contra o ataque armado, você pode imediatamente tentar uma manobra de Desarme contra o atacante como uma reação.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma provê o benefício da vantagem Prender Arma: se você usar a ação de defender-se enquanto portando a arma e tiver sucesso contra o ataque armado, você pode imediatamente tentar uma manobra de Desarme contra o atacante como uma reação.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501307, // 10059,
		name: "Estranguladora",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma provê o benefício da vantagem Estrangular: Após um teste de ataque e de agarrar com sucesso, o alvo é sufocando enquanto você manter o alvo agarrado.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma provê o benefício da vantagem Estrangular: Após um teste de ataque e de agarrar com sucesso, o alvo é sufocando enquanto você manter o alvo agarrado.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501308, // 10060,
		name: "Impressionante",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>O design ou função da arma é impressionante o suficiente para conceder ao portador um bônus circunstancial de +2 em testes de interação envolvendo ela, geralmente Intimidação quando usado para ameaçar alguém.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>O design ou função da arma é impressionante o suficiente para conceder ao portador um bônus circunstancial de +2 em testes de interação envolvendo ela, geralmente Intimidação quando usado para ameaçar alguém.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501309, // 10061,
		name: "Indestrutível",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>A forma física da arma não pode ser danificada. É imune a ataques de esmagamento e, embora possa ser retirado do portador, não pode ser destruído.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>A forma física da arma não pode ser danificada. É imune a ataques de esmagamento e, embora possa ser retirado do portador, não pode ser destruído.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501310, // 10062,
		name: "Ocultável",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma ou é pequena e fácil de esconder ou pode ser dobrada ou recolhida em uma forma ocultável. Isto é similar ao modificador Sutil e provê bônus circunstancial de +10 para testes de Prestidigitação para esconder a arma (com base CD 20 para ser encontrada como teste rotineiro).</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma ou é pequena e fácil de esconder ou pode ser dobrada ou recolhida em uma forma ocultável. Isto é similar ao modificador Sutil e provê bônus circunstancial de +10 para testes de Prestidigitação para esconder a arma (com base CD 20 para ser encontrada como teste rotineiro).</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501311, // 10063,
		name: "Perigosa",
		extra: true,
		flat: true,
		ranked: true,
		rank: 1,
		maxRank: 4,
		hasTrait: false,
		exclusive: true,
		description: `<p>Armas perigosas são mais prováveis de causar acertos críticos: cada graduação desta qualidade aumenta a ameaça de crítico da arma em 1, para um máximo de 16-20 com 4 graduações.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Armas perigosas são mais prováveis de causar acertos críticos: cada graduação desta qualidade aumenta a ameaça de crítico da arma em 1, para um máximo de 16-20 com 4 graduações.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501312, // 10064,
		name: "Pessoal",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>A arma é "restrita" para o usuário de alguma forma (assinatura biométrica, leitura de aura, link mágico, etc.) de forma que somente o usuário pode usá-la. A arma simplesmente não funciona para mais ninguém.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>A arma é "restrita" para o usuário de alguma forma (assinatura biométrica, leitura de aura, link mágico, etc.) de forma que somente o usuário pode usá-la. A arma simplesmente não funciona para mais ninguém.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501313, // 10065,
		name: "Preensível",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma provê o benefício da vantagem Agarrar Rápido: após um acerto com a arma, faça imediatamente um teste de agarrar contra o alvo como uma ação livre, usando o Dano da arma como sua graduação de Força. A arma inflinge seu dano normal e conta como teste de ataque inicial para manobra de Agarrar o alvo.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma provê o benefício da vantagem Agarrar Rápido: após um acerto com a arma, faça imediatamente um teste de agarrar contra o alvo como uma ação livre, usando o Dano da arma como sua graduação de Força. A arma inflinge seu dano normal e conta como teste de ataque inicial para manobra de Agarrar o alvo.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501314, // 10066,
		name: "Preensível (Sem Dano)",
		extra: true,
		flat: true,
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma provê o benefício da vantagem Agarrar Rápido: após um acerto com a arma, faça imediatamente um teste de agarrar contra o alvo como uma ação livre, usando o Dano da arma como sua graduação de Força.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma provê o benefício da vantagem Agarrar Rápido: após um acerto com a arma, faça imediatamente um teste de agarrar contra o alvo como uma ação livre, usando o Dano da arma como sua graduação de Força.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501315, // 10066,
		name: "Quebradora",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>A arma conde os benefícios da vantagem Quebrar Arma: se você realizar uma ação de defender-se enquanto empunha a arma, e se defender com sucesso contra ataque armado, você pode fazer um teste imediato de quebrar contra a arma do atacante como uma reação.</p>`,
		descriptionElement: <>
			<p>A arma conde os benefícios da vantagem Quebrar Arma: se você realizar uma ação de defender-se enquanto empunha a arma, e se defender com sucesso contra ataque armado, você pode fazer um teste imediato de quebrar contra a arma do atacante como uma reação.</p>
			<p><b>Observação</b>: A arma construída com este modificador não causa Dano, apenas a manobra de Agarrar.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501316, // 10066,
		name: "Quebrar",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Esta arma é especialmente eficaz em quebrar objetos empunhados, você não sobre penalidade em testes de ataque ao fazer ataque de quebrar contra objeto sendo empunhado por outro personagem.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma é especialmente eficaz em quebrar objetos empunhados, você não sobre penalidade em testes de ataque ao fazer ataque de quebrar contra objeto sendo empunhado por outro personagem.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
	{
		id: 501317, // 11034,
		name: "Anti-Criatura",
		extra: false,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Esta arma é especialmente eficaz contra um certo tipo de alvo. Isso é geralmente graduações de Dano adicionais com falha Limitado baseado em quão raro o alvo costuma ser. Excluindo metade dos alvos em potencial vale uma falha de -1.</p>
		<p>Uma vez que os benefícios de Anti-Criatura são limitados por Nível de Poder, eles podem fazer a arma menos eficaz no geral, então Mestres podem querer permitir de torcer os limites de Nível de Poder para armas Anti-Criaturas, permitindo seu bônus de Dano excessivo ir até 2 graduações acima. Mais do que isso não é recomendável.</p>
		<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>`,
		descriptionElement: <>
			<p>Esta arma é especialmente eficaz contra um certo tipo de alvo. Isso é geralmente graduações de Dano adicionais com falha Limitado baseado em quão raro o alvo costuma ser. Excluindo metade dos alvos em potencial vale uma falha de -1.</p>
			<p>Uma vez que os benefícios de Anti-Criatura são limitados por Nível de Poder, eles podem fazer a arma menos eficaz no geral, então Mestres podem querer permitir de torcer os limites de Nível de Poder para armas Anti-Criaturas, permitindo seu bônus de Dano excessivo ir até 2 graduações acima. Mais do que isso não é recomendável.</p>
			<p style={{fontStyle: 'italic'}}><b>Aparece em:</b> Guia das Bugigangas.</p>
		</>
	},
];

// Deflexão: 5014
const _DeflectionModifiers: ListedModifier[] = [
	{
		id: 501401, // 10070,
		name: "Redirecionar",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode redirecionar ataques que defletiu com sucesso contra qualquer alvo dentro do alcance normal do ataque, como Reflexão. Você deve ter o extra Reflexão para pegar este aqui.</p>`,
		descriptionElement: <>
			<p>Você pode redirecionar ataques que defletiu com sucesso contra qualquer alvo dentro do alcance normal do ataque, como Reflexão. Você deve ter o extra Reflexão para pegar este aqui.</p>
		</>
	},
	{
		id: 501402, // 10071,
		name: "Reflexão",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode refletir ataques de volta ao atacante como uma ação livre. Primeiro, você deve ser bem-sucedido em Defletir o ataque, então deve fazer um teste de ataque normal usando seu modificador de ataque para acertar com o ataque refletido. Ele causa seu efeito normal caso acerte.</p>`,
		descriptionElement: <>
			<p>Você pode refletir ataques de volta ao atacante como uma ação livre. Primeiro, você deve ser bem-sucedido em Defletir o ataque, então deve fazer um teste de ataque normal usando seu modificador de ataque para acertar com o ataque refletido. Ele causa seu efeito normal caso acerte.</p>
		</>
	},
];

// Encolhimento: 5015
const _ShrinkingModifiers: ListedModifier[] = [
	{
		id: 501501, // 10072,
		name: "Atômico",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Com Encolhimento 20 (e graduação de tamanho -7), você pode diminuir ao nível molecular ou até mesmo atômico, o que permite que você atravesse objetos sólidos passando por entre seus átomos. Leva pelo menos um turno inteiro para fazer isso, possivelmente mais para objetos maiores. Você é efetivamente imune a dano e a muitos efeitos nessa escala, uma vez que, na prática, saiu do universo normal. O mestre decide se um efeito específico pode alcançá-lo no nível atômico. Caso tenha este extra, você também pode adquirir o efeito Viagem Dimensional, que permite que você mude para um “universo” subatômico ou reino similar.</p>`,
		descriptionElement: <>
			<p>Com Encolhimento 20 (e graduação de tamanho -7), você pode diminuir ao nível molecular ou até mesmo atômico, o que permite que você atravesse objetos sólidos passando por entre seus átomos. Leva pelo menos um turno inteiro para fazer isso, possivelmente mais para objetos maiores. Você é efetivamente imune a dano e a muitos efeitos nessa escala, uma vez que, na prática, saiu do universo normal. O mestre decide se um efeito específico pode alcançá-lo no nível atômico. Caso tenha este extra, você também pode adquirir o efeito Viagem Dimensional, que permite que você mude para um “universo” subatômico ou reino similar.</p>
		</>
	},
	{
		id: 501502, // 10073,
		name: "Força Normal",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você conserva sua Força, Velocidade e Intimidação totais quando encolhe.</p>`,
		descriptionElement: <>
			<p>Você conserva sua Força, Velocidade e Intimidação totais quando encolhe.</p>
		</>
	},
];

// Enfraquecer: 5016
const _WeakenModifiers: ListedModifier[] = [
	{
		id: 501601, // 10074,
		name: "Amplo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode enfraquecer um conjunto amplo de características, uma de cada vez de acordo com os descritores de seu efeito. Você pode ser capaz de Enfraquecer Habilidades, por exemplo, ou Enfraquecer Efeitos Mentais. Você pode escolher que característica do conjunto é enfraquecida quando usa o efeito.</p>`,
		descriptionElement: <>
			<p>Você pode enfraquecer um conjunto amplo de características, uma de cada vez de acordo com os descritores de seu efeito. Você pode ser capaz de Enfraquecer Habilidades, por exemplo, ou Enfraquecer Efeitos Mentais. Você pode escolher que característica do conjunto é enfraquecida quando usa o efeito.</p>
		</>
	},
	{
		id: 501602, // 10075,
		name: "Preciso",
		extra: true,
		flat: true, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um efeito de Enfraquecer capaz de reduzir mais de uma característica por vez pode ter este modificador, que permite que você escolha quais características são afetadas, enquanto não afeta outras. Perceba que isso é diferente do extra Seletivo (a seguir).</p>`,
		descriptionElement: <>
			<p>Um efeito de Enfraquecer capaz de reduzir mais de uma característica por vez pode ter este modificador, que permite que você escolha quais características são afetadas, enquanto não afeta outras. Perceba que isso é diferente do extra Seletivo (a seguir).</p>
		</>
	},
	{
		id: 501603, // 10076,
		name: "Progressivo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 2,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Um Efeito de Enfraquecer Progressivo reduz as características afetadas a cada rodada até que o alvo resista com sucesso. Faça um novo teste de salvamento para o alvo no final de cada turno; falha significa que a(s) característica(s) é(são) afetada(s) um pouco mais, enquanto sucesso para o Enfraquecer Progressivo, mas o alvo ainda deve recuperar graduações já perdidas (na razão de 1 ponto por turno).</p>`,
		descriptionElement: <>
			<p>Um Efeito de Enfraquecer Progressivo reduz as características afetadas a cada rodada até que o alvo resista com sucesso. Faça um novo teste de salvamento para o alvo no final de cada turno; falha significa que a(s) característica(s) é(são) afetada(s) um pouco mais, enquanto sucesso para o Enfraquecer Progressivo, mas o alvo ainda deve recuperar graduações já perdidas (na razão de 1 ponto por turno).</p>
		</>
	},
	{
		id: 501604, // 10077,
		name: "Seletivo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 2,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este extra é aplicado a um Enfraquecer de Área para que afete apenas alguns alvos, mas não outros. Combinado com Preciso (anteriormente), você pode usar um Enfraquecer de Área para afetar seletivamente apenas certas características de certos alvos.</p>`,
		descriptionElement: <>
			<p>Este extra é aplicado a um Enfraquecer de Área para que afete apenas alguns alvos, mas não outros. Combinado com Preciso (anteriormente), você pode usar um Enfraquecer de Área para afetar seletivamente apenas certas características de certos alvos.</p>
		</>
	},
	{
		id: 501605, // 10078,
		name: "Simultâneo",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Este modificador deve ser aplicado em conjunto com Amplo, e permite que Enfraquecer afete todas as características de um mesmo conjunto ao mesmo tempo. Cada característica perde a diferença entre o resultado do teste de salvamento e a CD em pontos de poder em um teste falho. Assim, Enfraquecer Fogo Simultâneo subtrai pontos de todos os efeitos de fogo que o alvo possua com um único ataque.</p>`,
		descriptionElement: <>
			<p>Este modificador deve ser aplicado em conjunto com Amplo, e permite que Enfraquecer afete todas as características de um mesmo conjunto ao mesmo tempo. Cada característica perde a diferença entre o resultado do teste de salvamento e a CD em pontos de poder em um teste falho. Assim, Enfraquecer Fogo Simultâneo subtrai pontos de todos os efeitos de fogo que o alvo possua com um único ataque.</p>
		</>
	},
];

// Ilusão: 5018
const _IllusionModifiers: ListedModifier[] = [
	{
		id: 501801, // 10079,
		name: "Independente",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Suas ilusões ativas exigem apenas uma ação livre para serem mantidas.</p>`,
		descriptionElement: <>
			<p>Suas ilusões ativas exigem apenas uma ação livre para serem mantidas.</p>
		</>
	},
	{
		id: 501802, // 10080,
		name: "Psíquica",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode "moldar" Ilusões com este modificador, criando justo o que o alvo espera perceber. Em particular, este poder permite você criar ilusões baseado nas informações conhecidas pelo alvo, mas não à você, como a voz ou aparência de um ente querido, ou ter um uma documentação ou autorização apropriada em mãos. Trate a graduação deste modificador como Leitura Mental e faça um teste oposto (graduação do modificador versus a Vontade do alvo) para determinar o grau de informação. Você só pode "ler" informação de um alvo para criar a ilusão, entretanto (com o poder certo de ilusão) poderia potencialmente projetar "shows" dos pensamentos ou memórias de um alvo. Uma ilusão bem colocada geralmente concede um bônus de circunstância para perícias relacionadas, especialmente perícias de interação, e pode ser o que precisava para o teste em geral (como parecer uma pessoa com autorização ou carregar a identidade apropriada).</p>`,
		descriptionElement: <>
			<p>Você pode "moldar" Ilusões com este modificador, criando justo o que o alvo espera perceber. Em particular, este poder permite você criar ilusões baseado nas informações conhecidas pelo alvo, mas não à você, como a voz ou aparência de um ente querido, ou ter um uma documentação ou autorização apropriada em mãos. Trate a graduação deste modificador como Leitura Mental e faça um teste oposto (graduação do modificador versus a Vontade do alvo) para determinar o grau de informação. Você só pode "ler" informação de um alvo para criar a ilusão, entretanto (com o poder certo de ilusão) poderia potencialmente projetar "shows" dos pensamentos ou memórias de um alvo. Uma ilusão bem colocada geralmente concede um bônus de circunstância para perícias relacionadas, especialmente perícias de interação, e pode ser o que precisava para o teste em geral (como parecer uma pessoa com autorização ou carregar a identidade apropriada).</p>
		</>
	},
	{
		id: 501803, // 10081,
		name: "Seletiva",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você escolhe quem percebe sua Ilusão e quem não a percebe.</p>`,
		descriptionElement: <>
			<p>Você escolhe quem percebe sua Ilusão e quem não a percebe.</p>
		</>
	},
	{
		id: 501804, // 11034,
		name: "Limitada a Um Alvo",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Apenas um único alvo por vez pode perceber sua Ilusão.</p>`,
		descriptionElement: <>
			<p>Apenas um único alvo por vez pode perceber sua Ilusão.</p>
		</>
	},
	{
		id: 501805, // 11035,
		name: "Resistível",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Ilusões Resistíveis por Vontade normalmente são efeitos alucinatórios projetados na mente do alvo. Esta falha é comumente combinada com Seletiva, para que apenas alvos que você escolha percebam suas ilusões. Ilusões Resistíveis por Fortitude podem representar uma droga alucinógena ou efeito bioquímico similar. Alvos imunes a efeitos que mirem o salvamento não serão afetados pela ilusão. Assim, por exemplo, Ilusões Resistíveis por Fortitude ou por Vontade não têm efeito em alvos não vivos. O teste de salvamento é em adição ao teste de Intuição. O primeiro determina se o alvo resiste ao efeito que criou a ilusão; o segundo determina se o alvo nota algo errado sobre a ilusão, revelando-a como falsa.</p>`,
		descriptionElement: <>
			<p>Ilusões Resistíveis por Vontade normalmente são efeitos alucinatórios projetados na mente do alvo. Esta falha é comumente combinada com Seletiva, para que apenas alvos que você escolha percebam suas ilusões. Ilusões Resistíveis por Fortitude podem representar uma droga alucinógena ou efeito bioquímico similar. Alvos imunes a efeitos que mirem o salvamento não serão afetados pela ilusão. Assim, por exemplo, Ilusões Resistíveis por Fortitude ou por Vontade não têm efeito em alvos não vivos. O teste de salvamento é em adição ao teste de Intuição. O primeiro determina se o alvo resiste ao efeito que criou a ilusão; o segundo determina se o alvo nota algo errado sobre a ilusão, revelando-a como falsa.</p>
		</>
	},
	{
		id: 501806, // 11036,
		name: "Retroalimentação",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Embora Ilusão não tenha uma "manifestação" física em si, pode ter esta falha. No caso de um ataque que cause dano a uma de suas ilusões, você sofre dano, usando as diretrizes dadas na descrição da falha Retroalimentação.</p>`,
		descriptionElement: <>
			<p>Embora Ilusão não tenha uma "manifestação" física em si, pode ter esta falha. No caso de um ataque que cause dano a uma de suas ilusões, você sofre dano, usando as diretrizes dadas na descrição da falha Retroalimentação.</p>
		</>
	},
];

// Imunidade: 5020
const _ImmunityModifiers: ListedModifier[] = [
	{
		id: 502001, // 10082,
		name: "Redirecionar",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode redirecionar ataques contra os quais é imune para qualquer alvo dentro do alcance normal do ataque, como em Reflexão. Você deve ter o extra Reflexão para comprar este aqui.</p>`,
		descriptionElement: <>
			<p>Você pode redirecionar ataques contra os quais é imune para qualquer alvo dentro do alcance normal do ataque, como em Reflexão. Você deve ter o extra Reflexão para comprar este aqui.</p>
		</>
	},
	{
		id: 502002, // 10083,
		name: "Reflexão",
		extra: true,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode refletir ataques de volta ao atacante como uma ação livre. Primeiro, você deve ser bem-sucedido em Defletir o ataque, então deve fazer um teste de ataque normal usando seu modificador de ataque para acertar com o ataque refletido. Ele causa seu efeito normal caso acerte.</p>`,
		descriptionElement: <>
			<p>Você pode refletir ataques de volta ao atacante como uma ação livre. Primeiro, você deve ser bem-sucedido em Defletir o ataque, então deve fazer um teste de ataque normal usando seu modificador de ataque para acertar com o ataque refletido. Ele causa seu efeito normal caso acerte.</p>
		</>
	},
	{
		id: 502003, // 11037,
		name: "Limitado à Metade do Efeito",
		extra: false,
		flat: false, 
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você sofre metade do efeito em vez de ser imune a ele. Para efeitos ambientais, você faz testes apenas na metade do tempo. Para outros efeitos, divida a graduação do efeito pela metade (arredondado para baixo) antes de determinar a CD do teste de salvamento.</p>`,
		descriptionElement: <>
			<p>Você sofre metade do efeito em vez de ser imune a ele. Para efeitos ambientais, você faz testes apenas na metade do tempo. Para outros efeitos, divida a graduação do efeito pela metade (arredondado para baixo) antes de determinar a CD do teste de salvamento.</p>
		</>
	},
];

// Intangibilidade: 5021
const _InsubstantialModifiers: ListedModifier[] = [
	{
		id: 502101, // 10083,
		name: "Ataque (Outros)",
		extra: true,
		flat: false,
		ranked: false,
		rank: 0,
		maxRank: 0,
		hasTrait: false,
		exclusive: true,
		description: `<p>Aplicado à Intangibilidade, este extra o transforma em um efeito de alcance curto capaz de deixar os alvos intangíveis. Você deve ser capaz de tocar o alvo, o que significa que deve ter o modificador Afeta Corpóreo para usá-lo enquanto está intangível. Este modificador é mais eficiente entre 2 e 4 graduações, uma vez que a vítima perde um pouco ou toda sua capacidade de interagir com o mundo físico. O salvamento padrão para um Ataque de Intangibilidade é Esquiva, embora possa ser Fortitude ou Vontade, como adequado para os descritores do seu efeito. Você precisa agarrar um alvo para arrastá-lo para dentro de um objeto sólido a menos que o alvo já esteja indefeso. Você e o alvo não são intangíveis um para o outro. O custo é +0 por graduação se você puder apenas fazer Ataque de Intangibilidade ou +1 por graduação se você puder ficar Intangível e fazer um ataque para deixar os outros Intangíveis.</p>`,
		descriptionElement: <>
			<p>Aplicado à Intangibilidade, este extra o transforma em um efeito de alcance curto capaz de deixar os alvos intangíveis. Você deve ser capaz de tocar o alvo, o que significa que deve ter o modificador Afeta Corpóreo para usá-lo enquanto está intangível. Este modificador é mais eficiente entre 2 e 4 graduações, uma vez que a vítima perde um pouco ou toda sua capacidade de interagir com o mundo físico. O salvamento padrão para um Ataque de Intangibilidade é Esquiva, embora possa ser Fortitude ou Vontade, como adequado para os descritores do seu efeito. Você precisa agarrar um alvo para arrastá-lo para dentro de um objeto sólido a menos que o alvo já esteja indefeso. Você e o alvo não são intangíveis um para o outro. O custo é +0 por graduação se você puder apenas fazer Ataque de Intangibilidade ou +1 por graduação se você puder ficar Intangível e fazer um ataque para deixar os outros Intangíveis.</p>
		</>
	},
	{
		id: 502102, // 10084,
		name: "Ataque (Pessoal + Outros)",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Aplicado à Intangibilidade, este extra o transforma em um efeito de alcance curto capaz de deixar os alvos intangíveis. Você deve ser capaz de tocar o alvo, o que significa que deve ter o modificador Afeta Corpóreo para usá-lo enquanto está intangível. Este modificador é mais eficiente entre 2 e 4 graduações, uma vez que a vítima perde um pouco ou toda sua capacidade de interagir com o mundo físico. O salvamento padrão para um Ataque de Intangibilidade é Esquiva, embora possa ser Fortitude ou Vontade, como adequado para os descritores do seu efeito. Você precisa agarrar um alvo para arrastá-lo para dentro de um objeto sólido a menos que o alvo já esteja indefeso. Você e o alvo não são intangíveis um para o outro. O custo é +0 por graduação se você puder apenas fazer Ataque de Intangibilidade ou +1 por graduação se você puder ficar Intangível e fazer um ataque para deixar os outros Intangíveis.</p>`,
		descriptionElement: <>
			<p>Aplicado à Intangibilidade, este extra o transforma em um efeito de alcance curto capaz de deixar os alvos intangíveis. Você deve ser capaz de tocar o alvo, o que significa que deve ter o modificador Afeta Corpóreo para usá-lo enquanto está intangível. Este modificador é mais eficiente entre 2 e 4 graduações, uma vez que a vítima perde um pouco ou toda sua capacidade de interagir com o mundo físico. O salvamento padrão para um Ataque de Intangibilidade é Esquiva, embora possa ser Fortitude ou Vontade, como adequado para os descritores do seu efeito. Você precisa agarrar um alvo para arrastá-lo para dentro de um objeto sólido a menos que o alvo já esteja indefeso. Você e o alvo não são intangíveis um para o outro. O custo é +0 por graduação se você puder apenas fazer Ataque de Intangibilidade ou +1 por graduação se você puder ficar Intangível e fazer um ataque para deixar os outros Intangíveis.</p>
		</>
	}	
];

// Morfar: 5025
const _MorphModifiers: ListedModifier[] = [
	{
		id: 502501, // 10085,
		name: "Metamorfose",
		extra: true,
		flat: true,
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Morfar altera apenas sua aparência; você mantém todas as características da sua forma normal. Este modificador permite que você tenha um conjunto de características alternativo — na prática, um personagem alternativo em quem você se transforma, um conjunto de características por graduação de Metamorfo. Você pode mudar entre conjuntos de características à vontade, uma vez por rodada, como uma ação livre. Suas outras formas devem ter o mesmo total de pontos que você, e todas estão sujeitas aos mesmos limites de nível de poder. Elas também podem ter características adequadas ao seu efeito Morfar. Por exemplo, caso você possa Morfar apenas para formas humanoides, então suas formas alternativas devem ser todas humanoides. Todas as suas formas também devem ter seu efeito Morfar completo; esses pontos de poder não podem ser realocados. O mestre pode exigir certas características comuns adicionais para todas as suas formas, especialmente habilidades e perícias mentais. Metamorfo é mais adequado para personagens com conjuntos definidos de características alternativas. Para um personagem capaz de se transformar em um número virtualmente ilimitado de formas com características variantes, veja o efeito Variável.</p>`,
		descriptionElement: <>
			<p>Morfar altera apenas sua aparência; você mantém todas as características da sua forma normal. Este modificador permite que você tenha um conjunto de características alternativo — na prática, um personagem alternativo em quem você se transforma, um conjunto de características por graduação de Metamorfo. Você pode mudar entre conjuntos de características à vontade, uma vez por rodada, como uma ação livre. Suas outras formas devem ter o mesmo total de pontos que você, e todas estão sujeitas aos mesmos limites de nível de poder. Elas também podem ter características adequadas ao seu efeito Morfar. Por exemplo, caso você possa Morfar apenas para formas humanoides, então suas formas alternativas devem ser todas humanoides. Todas as suas formas também devem ter seu efeito Morfar completo; esses pontos de poder não podem ser realocados. O mestre pode exigir certas características comuns adicionais para todas as suas formas, especialmente habilidades e perícias mentais. Metamorfo é mais adequado para personagens com conjuntos definidos de características alternativas. Para um personagem capaz de se transformar em um número virtualmente ilimitado de formas com características variantes, veja o efeito Variável.</p>
		</>
	}
];

// Leitura Mental: 5023
export const _MindReadingModifiers: ListedModifier[] = [
	{
		id: 502301, // 10089,
		name: "Cumulativo",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Sua Leitura Mental soma quaisquer graus de sucesso posteriores aos graus presente no alvo, em vez de usar apenas o resultado do novo teste oposto. Por exemplo, caso você tenha um grau de contato e faça outro teste de Leitura Mental com um grau, você agora tem dois graus de contato.</p>`,
		descriptionElement: <>
			<p>Sua Leitura Mental soma quaisquer graus de sucesso posteriores aos graus presente no alvo, em vez de usar apenas o resultado do novo teste oposto. Por exemplo, caso você tenha um grau de contato e faça outro teste de Leitura Mental com um grau, você agora tem dois graus de contato.</p>
		</>
	},
	{
		id: 502302, // 10090,
		name: "Elo Sensorial",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode "entrar" nos sentidos de seus alvos, percebendo o que eles percebem como no efeito Sentido Remoto, desde que você tenha pelo menos um grau de contato. Seus próprios sentidos ficam inativos enquanto você está usando sua ligação sensorial e você pode perceber através dos sentidos de um alvo de cada vez.</p>`,
		descriptionElement: <>
			<p>Você pode "entrar" nos sentidos de seus alvos, percebendo o que eles percebem como no efeito Sentido Remoto, desde que você tenha pelo menos um grau de contato. Seus próprios sentidos ficam inativos enquanto você está usando sua ligação sensorial e você pode perceber através dos sentidos de um alvo de cada vez.</p>
		</>
	},
	{
		id: 502303, // 10091,
		name: "Sem Esforço",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Tentar de novo depois de dois ou mais graus de falha não exige esforço extra. Você pode tentar um número ilimitado de vezes.</p>`,
		descriptionElement: <>
			<p>Tentar de novo depois de dois ou mais graus de falha não exige esforço extra. Você pode tentar um número ilimitado de vezes.</p>
		</>
	},
	// Falhas
	{
		id: 502304, // 11038,
		name: "Limitado pelo Idioma",
		extra: false,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você só pode compreender os pensamentos ou memórias do alvo caso vocês compartilhem um idioma comum.</p>`,
		descriptionElement: <>
			<p>Você só pode compreender os pensamentos ou memórias do alvo caso vocês compartilhem um idioma comum.</p>
		</>
	},
	{
		id: 502305, // 11039,
		name: "Limitado para Elo Sensorial",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Caso você tenha o extra Ligação Sensorial e esta falha, você só pode tocar nos sentidos do alvo; você não pode ler seus pensamentos ou memórias.</p>`,
		descriptionElement: <>
			<p>Caso você tenha o extra Ligação Sensorial e esta falha, você só pode tocar nos sentidos do alvo; você não pode ler seus pensamentos ou memórias.</p>
		</>
	},
	{
		id: 502306, // 11040,
		name: "Limitado para Emoções",
		extra: false,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você só pode ler ou investigar emoções e associações emocionais, mas não pensamentos ou lembranças coerentes.</p>`,
		descriptionElement: <>
			<p>Você só pode ler ou investigar emoções e associações emocionais, mas não pensamentos ou lembranças coerentes.</p>
		</>
	},
	{
		id: 502307, // 11041,
		name: "Limitado para Pensamentos Superficiais",
		extra: false,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você só pode ler pensamentos superficiais e não pode alcançar graus mais altos de contato.</p>`,
		descriptionElement: <>
			<p>Você só pode ler pensamentos superficiais e não pode alcançar graus mais altos de contato.</p>
		</>
	},
];

// Teleporte: 5036
const _TeleportModifiers: ListedModifier[] = [
	{
		id: 503601, // 10091,
		name: "Acurado",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você não precisa conhecer nem sentir com precisão seu destino para se teleportar para ele, apenas deve ser capaz de descrevê-lo em linhas gerais, como "dentro do lobby do capitólio" ou "no topo da Torre Esmeralda". Caso o destino não esteja dentro do alcance de seu Teleporte, nada acontece.</p>`,
		descriptionElement: <>
			<p>Você não precisa conhecer nem sentir com precisão seu destino para se teleportar para ele, apenas deve ser capaz de descrevê-lo em linhas gerais, como "dentro do lobby do capitólio" ou "no topo da Torre Esmeralda". Caso o destino não esteja dentro do alcance de seu Teleporte, nada acontece.</p>
		</>
	},
	{
		id: 503602, // 10092,
		name: "Estendido",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode usar duas ações de movimento para fazer um teleporte estendido com uma graduação de distância igual à sua graduação neste efeito +8. Você fica tonto e vulnerável na rodada seguinte ao teleporte estendido.</p>`,
		descriptionElement: <>
			<p>Você pode usar duas ações de movimento para fazer um teleporte estendido com uma graduação de distância igual à sua graduação neste efeito +8. Você fica tonto e vulnerável na rodada seguinte ao teleporte estendido.</p>
		</>
	},
	{
		id: 503603, // 10093,
		name: "Fácil",
		extra: true,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você não fica tonto ou vulnerável quando faz teleportes estendidos (acima).</p>`,
		descriptionElement: <>
			<p>Você não fica tonto ou vulnerável quando faz teleportes estendidos (acima).</p>
		</>
	},
	{
		id: 503604, // 10094,
		name: "Giro",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode se teleportar, usar uma ação padrão e se teleportar de volta a seu ponto de origem em uma mesma rodada, desde que a distância total percorrida não exceda o alcance de seu Teleporte.</p>`,
		descriptionElement: <>
			<p>Você pode se teleportar, usar uma ação padrão e se teleportar de volta a seu ponto de origem em uma mesma rodada, desde que a distância total percorrida não exceda o alcance de seu Teleporte.</p>
		</>
	},
	{
		id: 503605, // 10095,
		name: "Mudar a Direção",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode mudar sua direção ou orientação depois de um teleporte.</p>`,
		descriptionElement: <>
			<p>Você pode mudar sua direção ou orientação depois de um teleporte.</p>
		</>
	},
	{
		id: 503606, // 10096,
		name: "Mudar a Velocidade",
		extra: true,
		flat: true,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você pode se teleportar "em descanso" para o seu destino. Entre outras coisas, isso significa que você pode se teleportar para fora de uma queda e não sofrer nenhum dano.</p>`,
		descriptionElement: <>
			<p>Você pode se teleportar "em descanso" para o seu destino. Entre outras coisas, isso significa que você pode se teleportar para fora de uma queda e não sofrer nenhum dano.</p>
		</>
	},
	{
		id: 503607, // 10097,
		name: "Portal",
		extra: true,
		flat: false,
		ranked: false,
		rank: 2,
		maxRank: 2,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você abre um portal ou passagem entre dois pontos como uma ação livre. O portal tem 1,5 metros de largura. Qualquer um tentando atravessar o portal (uma ação de movimento) é transportado. O portal permanece aberto enquanto você se concentrar, usando uma ação padrão por turno para mantê-lo.</p>`,
		descriptionElement: <>
			<p>Você abre um portal ou passagem entre dois pontos como uma ação livre. O portal tem 1,5 metros de largura. Qualquer um tentando atravessar o portal (uma ação de movimento) é transportado. O portal permanece aberto enquanto você se concentrar, usando uma ação padrão por turno para mantê-lo.</p>
		</>
	},
	// Falhas
	{
		id: 503608, // 11042,
		name: "Limitado a Estendido",
		extra: false,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você só pode realizar teleportes estendidos. Você deve ter o extra Estendido.</p>`,
		descriptionElement: <>
			<p>Você só pode realizar teleportes estendidos. Você deve ter o extra Estendido.</p>
		</>
	},
	{
		id: 503609, // 11043,
		name: "Meio",
		extra: false,
		flat: false,
		ranked: false,
		rank: 1,
		maxRank: 1,
		hasTrait: true,
		exclusive: true,
		description: `<p>Você precisa de um meio para sua teleportação, como cabos elétricos ou de telefone, raízes profundas, canais, sombras, chamas, espelhos, e assim por diante. Você só pode se teleportar de uma localização para locais em que seu meio existe.</p>`,
		descriptionElement: <>
			<p>Você precisa de um meio para sua teleportação, como cabos elétricos ou de telefone, raízes profundas, canais, sombras, chamas, espelhos, e assim por diante. Você só pode se teleportar de uma localização para locais em que seu meio existe.</p>
		</>
	},
	{
		id: 503610, // 11044,
		name: "Tempo de Transporte",
		extra: false,
		flat: true,
		ranked: true,
		rank: 1,
		maxRank: -1,
		hasTrait: false,
		exclusive: true,
		description: `<p>Você não se teletransporta instantaneamente. Cada graduação nesta falha aumenta em 1 graduação o tempo que você leva para chegar ao seu destino, a partir da graduação de tempo -1 (3 segundos).</p>`,
		descriptionElement: <>
			<p>Você não se teletransporta instantaneamente. Cada graduação nesta falha aumenta em 1 graduação o tempo que você leva para chegar ao seu destino, a partir da graduação de tempo -1 (3 segundos).</p>
		</>
	},
];

// Voo: 
const _FlightModifiers: ListedModifier[] = [
	{
		id: 504001, // 10098,
		name: "Aquático",
		extra: true,
		flat: true,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você pode se mover embaixo d’água tão facilmente quanto se move pelo ar. Você tem uma velocidade na água igual à sua graduação em Voo, menos 2, sujeita a todas as regras normais para nadar (veja a descrição da perícia Atletismo para detalhes). Você pode fazer seus testes de Atletismo para nadar como testes de rotina. Este poder não permite que você respire embaixo da água (para isso, veja Imunidade). Este é o poder Natação como um Efeito Alternativo.</p>`,
		descriptionElement: <>
			<p>Você pode se mover embaixo d’água tão facilmente quanto se move pelo ar. Você tem uma velocidade na água igual à sua graduação em Voo, menos 2, sujeita a todas as regras normais para nadar (veja a descrição da perícia Atletismo para detalhes). Você pode fazer seus testes de Atletismo para nadar como testes de rotina. Este poder não permite que você respire embaixo da água (para isso, veja Imunidade). Este é o poder Natação como um Efeito Alternativo.</p>
		</>
	},
	{
		id: 504002, // 11045,
		name: "Asas",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você tem asas que permitem que você voe, mas elas correm o risco de serem presas ou amarradas, o que evita que você possa voar. Caso esteja imobilizado, amarrado ou preso, você não pode voar. Você pode recuperar o uso de suas asas reativando seu efeito Voo uma vez que não esteja mais afetado pelas condições mencionadas.</p>`,
		descriptionElement: <>
			<p>Você tem asas que permitem que você voe, mas elas correm o risco de serem presas ou amarradas, o que evita que você possa voar. Caso esteja imobilizado, amarrado ou preso, você não pode voar. Você pode recuperar o uso de suas asas reativando seu efeito Voo uma vez que não esteja mais afetado pelas condições mencionadas.</p>
		</>
	},
	{
		id: 504003, // 11046,
		name: "Levitação",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você só consegue se mover na vertical, diretamente para cima ou para baixo, mas não para os lados, embora possa se permitir ser levado na direção do vento na horizontal.</p>`,
		descriptionElement: <>
			<p>Você só consegue se mover na vertical, diretamente para cima ou para baixo, mas não para os lados, embora possa se permitir ser levado na direção do vento na horizontal.</p>
		</>
	},
	{
		id: 504004, // 11047,
		name: "Planar",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você voa planando nas correntes de vento. Sua distância máxima planando é limitada pela graduação de distância vertical da sua altura inicial de voo, mais sua graduação de velocidade de voo. Você pode ser capaz de ganhar altitude de vez em quando, usando ventos e correntes térmicas ascendentes, de acordo com o mestre. Caso contrário, você pousa no fim de sua distância máxima.</p>`,
		descriptionElement: <>
			<p>Você voa planando nas correntes de vento. Sua distância máxima planando é limitada pela graduação de distância vertical da sua altura inicial de voo, mais sua graduação de velocidade de voo. Você pode ser capaz de ganhar altitude de vez em quando, usando ventos e correntes térmicas ascendentes, de acordo com o mestre. Caso contrário, você pousa no fim de sua distância máxima.</p>
		</>
	},
	{
		id: 504005, // 11048,
		name: "Plataforma",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Seu Voo depende de algum tipo de plataforma sobre o qual você fica de pé ou sentado. Caso falhe em um teste de salvamento enquanto voa, ou caso você seja agarrado por alguém que esteja no chão, você é derrubado ou empurrado de sua plataforma e não pode voar. Você pode recuperar o uso de sua plataforma voadora reativando seu efeito Voo no seu próximo turno.</p>`,
		descriptionElement: <>
			<p>Seu Voo depende de algum tipo de plataforma sobre o qual você fica de pé ou sentado. Caso falhe em um teste de salvamento enquanto voa, ou caso você seja agarrado por alguém que esteja no chão, você é derrubado ou empurrado de sua plataforma e não pode voar. Você pode recuperar o uso de sua plataforma voadora reativando seu efeito Voo no seu próximo turno.</p>
		</>
	},
];

// Invocar: 5022
const _SummonModifiers: ListedModifier[] = [
	{
		id: 502201, // 10099,
		name: "Ativo",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Seus capangas são especialmente independentes e não têm a condição tonto, podendo usar todas as ações normais em cada rodada.</p>`,
		descriptionElement: <>
			<p>Seus capangas são especialmente independentes e não têm a condição tonto, podendo usar todas as ações normais em cada rodada.</p>
		</>
	},
	{
		id: 502202, // 10100,
		name: "Capangas Múltiplos",
		extra: true,
		flat: false,
		ranked: true,
		hasTrait: false,
		exclusive: true,
		rank: 2,
		maxRank: -1,
		description: `<p>Você pode invocar mais de um capanga. Cada aplicação deste extra dobra sua quantidade de capangas. Por exemplo, com Invocar 6, você pode invocar um único capanga de 90 pontos. Com Capangas Múltiplos 1, você pode invocar dois capangas de 90 pontos, com Capangas Múltiplos 2, quatro e assim por diante. Invocar cada capanga leva uma ação padrão, a menos que você tenha o extra Horda.</p>`,
		descriptionElement: <>
			<p>Você pode invocar mais de um capanga. Cada aplicação deste extra dobra sua quantidade de capangas. Por exemplo, com Invocar 6, você pode invocar um único capanga de 90 pontos. Com Capangas Múltiplos 1, você pode invocar dois capangas de 90 pontos, com Capangas Múltiplos 2, quatro e assim por diante. Invocar cada capanga leva uma ação padrão, a menos que você tenha o extra Horda.</p>
		</>
	},
	{
		id: 502203, // 10101,
		name: "Controlado",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Seus capangas têm todos a condição controlado. Eles não têm vontade própria e estão completamente sob suas ordens.</p>`,
		descriptionElement: <>
			<p>Seus capangas têm todos a condição controlado. Eles não têm vontade própria e estão completamente sob suas ordens.</p>
		</>
	},
	{
		id: 502204, // 10102,
		name: "Elo Mental",
		extra: true,
		flat: true,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você tem um elo mental com seus capangas, o que permite que você se comunique com eles e dê ordens telepaticamente como o efeito Elo de Comunicação (veja o efeito Sentidos).</p>`,
		descriptionElement: <>
			<p>Você tem um elo mental com seus capangas, o que permite que você se comunique com eles e dê ordens telepaticamente como o efeito Elo de Comunicação (veja o efeito Sentidos).</p>
		</>
	},
	{
		id: 502205, // 10103,
		name: "Heroico",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 2,
		maxRank: 2,
		description: `<p>As criaturas invocadas por você não estão sujeitas às regras de capangas, sendo tratadas como personagens normais, e não têm a condição tonto. O mestre deve ser especialmente cauteloso ao permitir este extra para um efeito de Invocar usado por personagens jogadores, especialmente aqueles que podem invocar mais de um capanga.</p>`,
		descriptionElement: <>
			<p>As criaturas invocadas por você não estão sujeitas às regras de capangas, sendo tratadas como personagens normais, e não têm a condição tonto. O mestre deve ser especialmente cauteloso ao permitir este extra para um efeito de Invocar usado por personagens jogadores, especialmente aqueles que podem invocar mais de um capanga.</p>
		</>
	},
	{
		id: 502206, // 10104,
		name: "Horda",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Caso tenha Capangas Múltiplos, você pode usar uma ação padrão para invocar qualquer número de capangas até sua quantidade máxima. Você fica vulnerável (veja a falha Distração) até o início de seu próximo turno quando invoca uma horda.</p>`,
		descriptionElement: <>
			<p>Caso tenha Capangas Múltiplos, você pode usar uma ação padrão para invocar qualquer número de capangas até sua quantidade máxima. Você fica vulnerável (veja a falha Distração) até o início de seu próximo turno quando invoca uma horda.</p>
		</>
	},
	{
		id: 502207, // 10105,
		name: "Responsivo",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você pode comandar seu(s) agente(s) invocado(s) como uma ação livre em vez de uma ação em movimento, entretanto, você só pode dar comandos uma vez por agente por turno.</p>`,
		descriptionElement: <>
			<p>Você pode comandar seu(s) agente(s) invocado(s) como uma ação livre em vez de uma ação em movimento, entretanto, você só pode dar comandos uma vez por agente por turno.</p>
		</>
	},
	{
		id: 502208, // 10106,
		name: "Sacrifício",
		extra: true,
		flat: true,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Quando você é atingido por um efeito que exija um teste de salvamento, pode gastar um ponto de vitória para direcionar o teste para um de seus capangas. O capanga deve estar dentro do alcance do efeito e ser um alvo viável. Desnecessário dizer que esta não é uma habilidade especialmente heroica. Na verdade, o mestre pode restringi-la a vilões (nesse caso, um herói ganha um ponto de vitória quando um vilão usar este extra para evitar um efeito sacrificando um capanga).</p>`,
		descriptionElement: <>
			<p>Quando você é atingido por um efeito que exija um teste de salvamento, pode gastar um ponto de vitória para direcionar o teste para um de seus capangas. O capanga deve estar dentro do alcance do efeito e ser um alvo viável. Desnecessário dizer que esta não é uma habilidade especialmente heroica. Na verdade, o mestre pode restringi-la a vilões (nesse caso, um herói ganha um ponto de vitória quando um vilão usar este extra para evitar um efeito sacrificando um capanga).</p>
		</>
	},
	{
		id: 502209, // 10107,
		name: "Tipo Variável",
		extra: true,
		flat: false,
		ranked: true,
		hasTrait: true,
		exclusive: true,
		rank: 1,
		maxRank: 2,
		description: `<p>Os capangas são idênticos em termos de características (embora possam diferir cosmeticamente). Com este modificador, você pode invocar capangas diferentes de um mesmo tipo geral (como elementais, pássaros, peixes, etc.), ou até mesmo de um tipo amplo (como animais, demônios, humanoides, etc.). <b>Tipo Geral: +1 por graduação. Tipo Amplo: +2 por graduação.</b></p>`,
		descriptionElement: <>
			<p>Os capangas são idênticos em termos de características (embora possam diferir cosmeticamente). Com este modificador, você pode invocar capangas diferentes de um mesmo tipo geral (como elementais, pássaros, peixes, etc.), ou até mesmo de um tipo amplo (como animais, demônios, humanoides, etc.). <b>Tipo Geral: +1 por graduação. Tipo Amplo: +2 por graduação.</b></p>
		</>
	},
	{
		id: 502210, // 11049,
		name: "Atitude",
		extra: false,
		flat: false,
		ranked: true,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 2,
		description: `<p>Seus capangas invocados são menos que cooperativos: indiferentes ou até mesmo inamistosos. Você pode usar perícias de interação e outros efeitos para fazer seus capangas invocados cooperarem, mas o sucesso não é de maneira nenhuma garantido! <b>Indiferente: -1 por graduação. Inamistoso: -2 por graduação.</b></p>`,
		descriptionElement: <>
			<p>Seus capangas invocados são menos que cooperativos: indiferentes ou até mesmo inamistosos. Você pode usar perícias de interação e outros efeitos para fazer seus capangas invocados cooperarem, mas o sucesso não é de maneira nenhuma garantido! <b>Indiferente: -1 por graduação. Inamistoso: -2 por graduação.</b></p>
		</>
	},
	{
		id: 502211, // 11050,
		name: "Movimentação Individual",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>O(s) agente(s) invocado(s) não aparecem perto do invocador, mas sim devem viajar até o invocador de onde estão, utilizando suas próprias capacidades de movimento.</p>`,
		descriptionElement: <>
			<p>O(s) agente(s) invocado(s) não aparecem perto do invocador, mas sim devem viajar até o invocador de onde estão, utilizando suas próprias capacidades de movimento.</p>
		</>
	},
	{
		id: 502212, // 11051,
		name: "Resistível",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: true,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Seus capangas ganham um teste de salvamento (normalmente Vontade) contra (CD 10 + graduação em Invocar) para evitar serem invocados. Caso sejam bem-sucedidos, você não pode tentar invocá-los de novo na mesma cena sem usar esforço extra.</p>`,
		descriptionElement: <>
			<p>Seus capangas ganham um teste de salvamento (normalmente Vontade) contra (CD 10 + graduação em Invocar) para evitar serem invocados. Caso sejam bem-sucedidos, você não pode tentar invocá-los de novo na mesma cena sem usar esforço extra.</p>
		</>
	},
];

// Mover Objetos: 5026
const _MoveObjectsModifiers: ListedModifier[] = [
	{
		id: 502601, // 10109,
		name: "Arma Improvisada ou Maestria em Arremesso",
		extra: true,
		flat: true,
		ranked: true,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: -1,
		description: `<p>Você é especialmente treinado em usar objetos como armas com seu poder. Cada graduação em cada uma dessas vantagens aumenta o dano de objetos brandidos ou arremessados usando Mover Objeto em 1.</p>`,
		descriptionElement: <>
			<p>Você é especialmente treinado em usar objetos como armas com seu poder. Cada graduação em cada uma dessas vantagens aumenta o dano de objetos brandidos ou arremessados usando Mover Objeto em 1.</p>
		</>
	},
	{
		id: 502602, // 10110,
		name: "Dano",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Seu efeito pode causar dano, como uma aplicação de Força normal, com dano igual à sua graduação. Isso inclui causar dano a alvos que você esteja agarrando e realizar ataques à distância para "golpear".</p>`,
		descriptionElement: <>
			<p>Seu efeito pode causar dano, como uma aplicação de Força normal, com dano igual à sua graduação. Isso inclui causar dano a alvos que você esteja agarrando e realizar ataques à distância para "golpear".</p>
		</>
	},
	{
		id: 502603, // 11053,
		name: "Direção Limitada",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: true,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você só pode mover objetos em uma direção ou caminho específicos, como apenas para cima e para baixo (na direção do chão e na direção contrária a ele), apenas para perto ou para longe de você (atração e repulsão) e assim por diante. Isso é útil para versões "gravitacionais" ou "magnéticas" do efeito.</p>`,
		descriptionElement: <>
			<p>Você só pode mover objetos em uma direção ou caminho específicos, como apenas para cima e para baixo (na direção do chão e na direção contrária a ele), apenas para perto ou para longe de você (atração e repulsão) e assim por diante. Isso é útil para versões "gravitacionais" ou "magnéticas" do efeito.</p>
		</>
	},
	{
		id: 502604, // 11054,
		name: "Limitação Material",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: true,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você só pode mover um tipo específico de objeto ou material, como apenas metais, plantas, rochas, água, e assim por diante.</p>`,
		descriptionElement: <>
			<p>Você só pode mover um tipo específico de objeto ou material, como apenas metais, plantas, rochas, água, e assim por diante.</p>
		</>
	},
];

// Rapidez: 5031
const _QuicknessModifiers: ListedModifier[] = [
	{
		id: 503101, // 11055,
		name: "Limitado a Uma Tarefa",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: true,
		exclusive: true,
		rank: 2,
		maxRank: 2,
		description: `<p>Sua Rapidez se aplica apenas a uma tarefa específica, como a ler, fazer cálculos matemáticos, e assim por diante.</p>`,
		descriptionElement: <>
			<p>Sua Rapidez se aplica apenas a uma tarefa específica, como a ler, fazer cálculos matemáticos, e assim por diante.</p>
		</>
	},
	{
		id: 503102, // 11056,
		name: "Limitado a Um Tipo",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: true,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Sua Rapidez se aplica apenas a tarefas físicas ou mentais, mas não a ambas.</p>`,
		descriptionElement: <>
			<p>Sua Rapidez se aplica apenas a tarefas físicas ou mentais, mas não a ambas.</p>
		</>
	},
];

// Sentido Remoto
const _RemoteSensesModifiers: ListedModifier[] = [
	{
		id: 503401, // 10111,
		name: "Não Condutor",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Efeitos sensoriais mirados contra o local para onde você deslocou seus sentidos não afetam você, mas você também não pode usar efeitos de percepção à distância via seu Sentido Remoto. Independentemente da limitação embutida, este é um extra, pois permite que você use seu Sentido Remoto para observar alvos com relativa segurança.</p>`,
		descriptionElement: <>
			<p>Efeitos sensoriais mirados contra o local para onde você deslocou seus sentidos não afetam você, mas você também não pode usar efeitos de percepção à distância via seu Sentido Remoto. Independentemente da limitação embutida, este é um extra, pois permite que você use seu Sentido Remoto para observar alvos com relativa segurança.</p>
		</>
	},
	{
		id: 503402, // 10112,
		name: "Simultânea",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você pode usar Sentido Remoto e seus sentidos normais ao mesmo tempo, percebendo dois locais como camadas "transparentes" um do outro. Isso significa que você é capaz de usar ações físicas enquanto usa seu Sentido Remoto, embora o efeito ainda assim exija sua duração normal para ser mantido. Você não fica vulnerável quando usa seu Sentido Remoto.</p>`,
		descriptionElement: <>
			<p>Você pode usar Sentido Remoto e seus sentidos normais ao mesmo tempo, percebendo dois locais como camadas "transparentes" um do outro. Isso significa que você é capaz de usar ações físicas enquanto usa seu Sentido Remoto, embora o efeito ainda assim exija sua duração normal para ser mantido. Você não fica vulnerável quando usa seu Sentido Remoto.</p>
		</>
	},
];

// Regeneração: 5032
const _RegenerationModifiers: ListedModifier[] = [
	{
		id: 503201, // 10113,
		name: "Persistente",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você pode regenerar dano Incurável (veja o modificador Incurável).</p>`,
		descriptionElement: <>
			<p>Você pode regenerar dano Incurável (veja o modificador Incurável).</p>
		</>
	},
];

// Nulificar: 
const _NullifyModifiers: ListedModifier[] = [
	{
		id: 502901, // 10114,
		name: "Aleatório",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 0,
		maxRank: 0,
		description: `<p>Em vez de ser contra-atacado, efeitos atingidos por seu Nulificar adquirem a falha Incontrolável e saem do controle (de acordo com o mestre).</p>`,
		descriptionElement: <>
			<p>Em vez de ser contra-atacado, efeitos atingidos por seu Nulificar adquirem a falha Incontrolável e saem do controle (de acordo com o mestre).</p>
		</>
	},
	{
		id: 502902, // 10115,
		name: "Amplo",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Nulificar Amplo pode contra-atacar efeitos de um descritor especificamente amplo, como efeitos mágicos, mutantes ou tecnológicos. Este modificador está disponível apenas com a permissão do mestre e pode depender dos efeitos disponíveis na série.</p>`,
		descriptionElement: <>
			<p>Nulificar Amplo pode contra-atacar efeitos de um descritor especificamente amplo, como efeitos mágicos, mutantes ou tecnológicos. Este modificador está disponível apenas com a permissão do mestre e pode depender dos efeitos disponíveis na série.</p>
		</>
	},
	{
		id: 502903, // 10116,
		name: "Concentração",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Todos os efeitos contra-atacados são anulados e não podem ser reativados enquanto você se concentrar. O usuário do efeito contra-atacado pode usar esforço extra para ganhar outro teste oposto contra Nulificar.</p>`,
		descriptionElement: <>
			<p>Todos os efeitos contra-atacados são anulados e não podem ser reativados enquanto você se concentrar. O usuário do efeito contra-atacado pode usar esforço extra para ganhar outro teste oposto contra Nulificar.</p>
		</>
	},
	{
		id: 502904, // 10117,
		name: "Sem Esforço",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Tentar de novo depois de dois ou mais graus de falha não exige Esforço Extra.</p>`,
		descriptionElement: <>
			<p>Tentar de novo depois de dois ou mais graus de falha não exige Esforço Extra.</p>
		</>
	},
	{
		id: 502905, // 10118,
		name: "Simultâneo",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Nulificar Simultâneo pode contra-atacar todos os efeitos de um descritor específico (como fogo ou magia) de uma vez só.</p>`,
		descriptionElement: <>
			<p>Nulificar Simultâneo pode contra-atacar todos os efeitos de um descritor específico (como fogo ou magia) de uma vez só.</p>
		</>
	},
	{
		id: 502906, // 10119,
		name: "Sustentado",
		extra: true,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Caso este modificador seja aplicado a Nulificar por Concentração, manter os efeitos contra-atacados suprimidos é apenas uma ação livre.</p>`,
		descriptionElement: <>
			<p>Caso este modificador seja aplicado a Nulificar por Concentração, manter os efeitos contra-atacados suprimidos é apenas uma ação livre.</p>
		</>
	},
];

// Variável: 
const _VariableModifiers: ListedModifier[] = [
	{
		id: 503801, // 10120,
		name: "Ação",
		extra: true,
		flat: false,
		ranked: true,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 3,
		description: `<p>Você pode mudar a configuração de seu efeito mais rapidamente, embora apenas uma Reação Variável possa mudar mais de uma vez por turno, mas então apenas como resposta às circunstâncias que a disparam. O mestre deveria ter cuidado com efeitos Variáveis que podem ser reconfigurados como uma ação livre ou reação: eles não apenas concedem uma tremenda flexibilidade, como também podem atrasar o andamento do jogo enquanto o jogador pondera possibilidades virtualmente infinitas para cada ação usando o efeito Variável. <b>Ação de Movimento: +1 por graduação. Ação Livre: +2 por graduação. Reação: +3 por graduação.</b></p>`,
		descriptionElement: <>
			<p>Você pode mudar a configuração de seu efeito mais rapidamente, embora apenas uma Reação Variável possa mudar mais de uma vez por turno, mas então apenas como resposta às circunstâncias que a disparam. O mestre deveria ter cuidado com efeitos Variáveis que podem ser reconfigurados como uma ação livre ou reação: eles não apenas concedem uma tremenda flexibilidade, como também podem atrasar o andamento do jogo enquanto o jogador pondera possibilidades virtualmente infinitas para cada ação usando o efeito Variável. <b>Ação de Movimento: +1 por graduação. Ação Livre: +2 por graduação. Reação: +3 por graduação.</b></p>
		</>
	},
	{
		id: 503802, // 11058,
		name: "Lento",
		extra: false,
		flat: false,
		ranked: false,
		hasTrait: false,
		exclusive: true,
		rank: 1,
		maxRank: 1,
		description: `<p>Você só pode reconfigurar seu efeito variável fora do tempo de ação. Você pode ter de acessar um laboratório, arsenal, grimório, ou outro equipamento especial, ou ter de realizar certos procedimentos ou rituais. Isso leva pelo menos um minuto, possivelmente até uma hora ou mais. O mestre define o tempo específico em casos onde isso faz diferença, mas deveria ser curto o suficiente para que você possa reconfigurar entre as cenas de um jogo, mas longo o suficiente para que você não possa efetivamente fazê-lo durante o tempo de ação. O mestre pode permitir que você gaste um ponto de vitória para reconfigurar seu efeito Variável durante o tempo de ação como uma façanha de poder, caso as circunstâncias assim o permitam.</p>`,
		descriptionElement: <>
			<p>Você só pode reconfigurar seu efeito variável fora do tempo de ação. Você pode ter de acessar um laboratório, arsenal, grimório, ou outro equipamento especial, ou ter de realizar certos procedimentos ou rituais. Isso leva pelo menos um minuto, possivelmente até uma hora ou mais. O mestre define o tempo específico em casos onde isso faz diferença, mas deveria ser curto o suficiente para que você possa reconfigurar entre as cenas de um jogo, mas longo o suficiente para que você não possa efetivamente fazê-lo durante o tempo de ação. O mestre pode permitir que você gaste um ponto de vitória para reconfigurar seu efeito Variável durante o tempo de ação como uma façanha de poder, caso as circunstâncias assim o permitam.</p>
		</>
	},
];

const _AttackMods = [10001, 10002, 10003, 10008, 10009, 10010, 10014, 10017, 10019, 10026, 10031, 10032, 10036, 10037, 11003, 11013];
const _PersonalToAttackMods = [10006, 10007, 10011]
const _CloseMods = [10008, 11003];
const _RangedMods = [10009, 11001, 11007];

const _DamageModList: number[] = _DamageModifiers.map((mod: ListedModifier) => mod.id);
const _AfflictionModList: number[] = _AfflictionModifiers.map((mod: ListedModifier) => mod.id);
const _ConcealmentModList: number[]  = _ConcealmentModifiers.map((mod: ListedModifier) => mod.id);
const _CommunicationModList: number[]  = _CommunicationModifier.map((mod: ListedModifier) => mod.id);
const _GrowthModList: number[]  = _GrowthModifier.map((mod: ListedModifier) => mod.id);
const _CreateModList: number[]  = _CreateModifiers.map((mod: ListedModifier) => mod.id);
const _HealingModList: number[]  = _HealingModifiers.map((mod: ListedModifier) => mod.id);
const _DeflectionModList: number[]  = _DeflectionModifiers.map((mod: ListedModifier) => mod.id);
const _ShrinkingModList: number[]  = _ShrinkingModifiers.map((mod: ListedModifier) => mod.id);
const _WeakenModList: number[]  = _WeakenModifiers.map((mod: ListedModifier) => mod.id);
const _IllusionModList: number[]  = _IllusionModifiers.map((mod: ListedModifier) => mod.id);
const _ImmunityModList: number[]  = _ImmunityModifiers.map((mod: ListedModifier) => mod.id);
const _InsubstantialModList: number[]  = _InsubstantialModifiers.map((mod: ListedModifier) => mod.id);
const _MorphModList: number[]  = _MorphModifiers.map((mod: ListedModifier) => mod.id);
const _MindReadingModList: number[]  = _MindReadingModifiers.map((mod: ListedModifier) => mod.id);
const _TeleportModList: number[]  = _TeleportModifiers.map((mod: ListedModifier) => mod.id);
const _FlightModList: number[] = _FlightModifiers.map((mod: ListedModifier) => mod.id);
const _SummonModList: number[] = _SummonModifiers.map((mod: ListedModifier) => mod.id);
const _MoveObjectsModList: number[] = _MoveObjectsModifiers.map((mod: ListedModifier) => mod.id);
const _QuicknessModList: number[] = _QuicknessModifiers.map((mod: ListedModifier) => mod.id);
const _RemoteSensesModList: number[] = _RemoteSensesModifiers.map((mod: ListedModifier) => mod.id);
const _RegenerationModList: number[] = _RegenerationModifiers.map((mod: ListedModifier) => mod.id);
const _NullifyModList: number[] = _NullifyModifiers.map((mod: ListedModifier) => mod.id);
const _VariableModList: number[] = _VariableModifiers.map((mod: ListedModifier) => mod.id);

export const nonPartialList: number [] = [10025, 500102, 500103, 10041, 11024, 500106, 500107, 501401, 501402, 501601, 501603, 501604, 501605, 502001, 502002, 502003, 502102, 503608, 504002, 504003, 504004, 50400, 502201, 502202, 502203, 502205, 502206, 502207, 502209, 502210, 502211, 503401, 503402, 502901, 502902, 502903, 502904, 502905, 502906, 503801, 503802];

export {
	_DamageModList, _AfflictionModList, _ConcealmentModList, 
	_CommunicationModList, _GrowthModList, _CreateModList, 
	_HealingModList, _DeflectionModList, _ShrinkingModList, 
	_WeakenModList, _IllusionModList, _ImmunityModList, 
	_InsubstantialModList, _MorphModList, _MindReadingModList, 
	_TeleportModList, _FlightModList, _SummonModList, 
	_MoveObjectsModList, _QuicknessModList, _RemoteSensesModList, 
	_RegenerationModList, _NullifyModList,
	_VariableModList
}

export {
	_AttackMods as AttackMods, _CloseMods as CloseMods, _RangedMods as RangedMods, _PersonalToAttackMods as PersonalToAttackMods,_ModifiersList, 
	_AfflictionModifiers, _ConcealmentModifiers, _CommunicationModifier,
	_GrowthModifier, _CreateModifiers, _HealingModifiers, _DamageModifiers, 
	_DeflectionModifiers, _ShrinkingModifiers, _WeakenModifiers, 
	_IllusionModifiers, _ImmunityModifiers, _InsubstantialModifiers,
	_MorphModifiers, _TeleportModifiers, _FlightModifiers,
	_SummonModifiers, _MoveObjectsModifiers, _QuicknessModifiers,
	_RemoteSensesModifiers, _RegenerationModifiers, _NullifyModifiers, 
	_VariableModifiers
};

// Novo ID x ID Antigo
export const _RenamedIDModsTable: number[][] = [
	// "Condição Extra"
	[500101, 10038], 
	// "Condição Variável"
	[500102, 10039],
	// "Cumulativo"
	[500103, 10040],
	// "Progressivo"
	[500104, 10041],
	// "Grau Limitado"
	[500105, 11024],
	// "Limitado a Terceiro Grau"
	[500106, 1025],
	// "Recuperação Instantânea"
	[500107, 1026],
	// "Mesclar"
	[500401, 11027],
	// "Parcial"
	[500402, 11028],
	// "Passiva"
	[500403, 11029],
	// "Área"
	[500801, 10121],
	// "Rápido"
	[500802, 10042],
	// "Densidade"
	[501001, 10087],
	// "Proteção em vez de Vigor"
	[501002, 10122],
	// "Somente Aumentar Tamanho"
	[501003, 11030],
	// "Amarrar"
	[501101, 10043],
	// "Estacionário"
	[501102, 10044],
	// "Inato"
	[501103, 10045],
	// "Móvel"
	[501104, 10046],
	// "Seletivo"
	[501105, 10047],
	// "Proporcional"
	[501106, 11031],
	// "Ação"
	[501201, 10048],
	// "Energizante"
	[501202, 10049],
	// "Estabilizar"
	[501203, 10050],
	// "Persistente"
	[501204, 10051],
	// "Ressurreição"
	[501205, 10052],
	// "Restaurador" - ID Repetido
	[501206, 10053],
	// "Empático"
	[501207, 11032],
	// "Temporário"
	[501208, 11033],
	// "Aura" - ID Repetido
	[501301, 10053],
	// "Defensiva"
	[501302, 10054],
	// "Derrubar"
	[501303, 10055],
	// "Desarme"
	[501304, 10056],
	// "Duplo"
	[501305, 10057],
	// "Emaranhada"
	[501306, 10058],
	// "Estranguladora"
	[501307, 10059],
	// "Impressionante"
	[501308, 10060],
	// "Indestrutível"
	[501309, 10061],
	// "Ocultável"
	[501310, 10062],
	// "Perigosa"
	[501311, 10063],
	// "Pessoal"
	[501312, 10064],
	// "Preensível"
	[501313, 10065],
	// "Preensível (Sem Dano)"
	[501314, 10066],
	// "Quebradora" - Essa não precisa pois é nova.
	[501315, -1],
	// "Quebrar" - Essa não precisa pois é nova.
	[501316, -1],
	// "Anti-Criatura" - ID Repetido
	[501317, 11034],
	// "Redirecionar"
	[501401, 10070],
	// "Reflexão"
	[501402, 10071],
	// "Atômico"
	[501501, 10072],
	// "Força Normal"
	[501502, 10073],
	// "Amplo"
	[501601, 10074],
	// "Preciso"
	[501602, 10075],
	// "Progressivo"
	[501603, 10076],
	// "Seletivo"
	[501604, 10077],
	// "Simultâneo"
	[501605, 10078],
	// "Independente"
	[501801, 10079],
	// "Psíquica"
	[501802, 10080],
	// "Seletiva"
	[501803, 10081],
	// "Limitada a Um Alvo" - ID Repetido
	[501804, 11034],
	// "Resistível"
	[501805, 11035],
	// "Retroalimentação"
	[501806, 11036],
	// "Redirecionar"
	[502001, 10082],
	// "Reflexão" - ID Repetido
	[502002, 10083],
	// "Limitado à Metade do Efeito"
	[502003, 11037],
	// "Ataque (Outros)" - ID Repetido
	[502101, 10083],
	// "Ataque (Pessoal + Outros)"
	[502102, 10084],
	// "Metamorfose"
	[502501, 10085],
	// "Cumulativo"
	[502301, 10089],
	// "Elo Sensorial"
	[502302, 10090],
	// "Sem Esforço" - ID Repetido
	[502303, 10091],
	// "Limitado pelo Idioma"
	[502304, 11038],
	// "Limitado para Elo Sensorial"
	[502305, 11039],
	// "Limitado para Emoções"
	[502306, 11040],
	// "Limitado para Pensamentos Superficiais"
	[502307, 11041],
	// "Acurado" - ID Repetido
	[503601, 10091],
	// "Estendido"
	[503602, 10092],
	// "Fácil"
	[503603, 10093],
	// "Giro"
	[503604, 10094],
	// "Mudar a Direção"
	[503605, 10095],
	// "Mudar a Velocidade"
	[503606, 10096],
	// "Portal"
	[503607, 10097],
	// "Limitado a Estendido"
	[503608, 11042],
	// "Meio"
	[503609, 11043],
	// "Tempo de Transporte"
	[503610, 11044],
	// "Aquático"
	[504001, 10098],
	// "Asas"
	[504002, 11045],
	// "Levitação"
	[504003, 11046],
	// "Planar"
	[504004, 11047],
	// "Plataforma"
	[50400, 11048],
	// "Ativo"
	[502201, 10099],
	// "Capangas Múltiplos"
	[502202, 10100],
	// "Controlado"
	[502203, 10101],
	// "Elo Mental"
	[502204, 10102],
	// "Heroico"
	[502205, 10103],
	// "Horda"
	[502206, 10104],
	// "Responsivo"
	[502207, 10105],
	// "Sacrifício"
	[502208, 10106],
	// "Tipo Variável"
	[502209, 10107],
	// "Atitude"
	[502210, 11049],
	// "Movimentação Individual"
	[502211, 11050],
	// "Resistível"
	[502212, 11051],
	// "Arma Improvisada ou Maestria em Arremesso"
	[502601, 10109],
	// "Dano"
	[502602, 10110],
	// "Direção Limitada"
	[502603, 11053],
	// "Limitação Material"
	[502604, 11054],
	// "Limitado a Uma Tarefa"
	[503101, 11055],
	// "Limitado a Um Tipo"
	[503102, 11056],
	// "Não Condutor"
	[503401, 10111],
	// "Simultânea"
	[503402, 10112],
	// "Persistente"
	[503201, 10113],
	// "Aleatório"
	[502901, 10114],
	// "Amplo"
	[502902, 10115],
	// "Concentração"
	[502903, 10116],
	// "Sem Esforço"
	[502904, 10117],
	// "Simultâneo"
	[502905, 10118],
	// "Sustentado"
	[502906, 10119],
	// "Ação"
	[503801, 10120],
	// "Lento"
	[503802, 11058]
];