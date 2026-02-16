import Header from "../components/Header";
import Section from "../components/Section";

const Home = () => {
  return (
    <>
      <section className="w-full h-full p-4">
        <Header
          name="Eduardo Felipe Sczepanski"
          application="Desenvolvedor Front-end - Designer Gráfico"
          email="eduardo.sczepanski@example.com"
          phone="(47) 9 9914-6580"
        >
          <p className="mt-4">
            Tenho experiência em Desenvolvimento Web, utilizando Laravel, PHP,
            React e Node. Com foco em boas práticas de acessibilidade e
            responsividade. Além disso, possuo habilidades em Figma, Photoshop e
            Illustrator, o que complementa minha capacidade de criar interfaces
            visuais modernas e intuitivas. Estou sempre em busca de aprender
            novas tecnologias e aprimorar minhas habilidades. Busco
            oportunidades desafiadoras na área de Desenvolvimento Web, onde eu
            possa contribuir com minha experiência e continuar evoluindo nessa
            jornada.
          </p>
        </Header>
        <h2 className="font-bold text-center my-4 text">
          Experiência Profissional
        </h2>
        <div className="flex flex-col gap-4">
          <Section
            title="Desenvolvedor - Universidade do Contestado"
            location="Mafra, Brasil - Presencial"
            info="Março de 2025 - atual - 11 meses"
          >
            <li>
              Atuo como responsável por prestar suporte ao sistema e ambiente da
              Universidade do Contestado.
            </li>
            <li>
              Colaboro com o desenvolvimento de novos projetos internos
              utilizando PHP, com Blade, Laravel e TailwindCSS.
            </li>
            <li>
              Desenvolvido pequenos sistemas utilizando TypeScript e Vue, na
              arquitetura voltada para MVC.
            </li>
            <li>Utilizado versionamento com Git e GitHub.</li>
            <li>Manutenção e suporte ao banco de dados MYSQL do sistema.</li>
          </Section>
          <Section
            title="Desenvolvedor SFCC - Everymind"
            location="São Paulo, Brasil - Remoto"
            info="Fevereiro de 2022 - Março de 2023 - 1 ano e 2 meses"
          >
            <li>
              Atuação em projetos B2C, Criação de componentes dinâmicos de
              PageDesigner, ContentAssets junto com documentação.
            </li>
            <li>
              Criação e customização de promoções. Implementação de framworks
              dentro de Cartuchos, como SLICK.
            </li>
            <li>E-mails customizados, configuração de JOBS</li>
          </Section>
          <Section
            title="Estágio - Compass.uol"
            location="São Paulo, Brasil - Remoto"
            info="Outubro de 2021 - Janeiro de 2022 - 4 meses"
          >
            <li>
              Criação de cartuchos SFCC. Configuração de Ambiente
              BusinessManager.
            </li>
            <li>
              Criação de atributos customizados, componentes tropicalizados,
              entendimento de acessibilidade de sites.
            </li>
            <li>Responsividade visual e adaptação a demais padrões de tela.</li>
          </Section>
        </div>
        <h2 className="font-bold text-center my-4 text">Formação Acadêmica</h2>
        <section>
          <p className="font-semibold text-sm">
            Bacharelado em Engenharia de Software
          </p>
          <p className="text-sm">Universidade do Contestado - Mafra, SC </p>
          <p className="text-xs">2019 - 2022 </p>
        </section>
        <h2 className="font-bold text-center my-4 text">
          Habilidades Profissionais
        </h2>
        <section className="[&>li]:ml-8 [&>li]:text-xs">
          <li>
            Conhecimento avançado em linguas de programação (HTML, CSS,
            Javascript);
          </li>
          <li>
            Conhecimento intermediário em frameworks (Laravel, Vue, React,
            TailwindCSS);
          </li>
          <li>Conheicmento intermediário em versionamento de Git;</li>
          <li>Conhecimento básico em PHP e MySQL;</li>
          <li>Experiência do Usuário e Acessibilidade;</li>
          <li>Prototipação em FIGMA.</li>
          <li>Trabalho em Equipe;</li>
        </section>
      </section>
    </>
  );
};

export default Home;
