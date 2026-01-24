# Guia de Contribuição

Obrigado por considerar contribuir para o Portfolio Jonh C.! 🎉

## 📋 Como Contribuir

### Reportando Bugs

Se você encontrou um bug:

1. Verifique se o bug já não foi reportado nas [Issues](https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C/issues)
2. Se não foi reportado, crie uma nova issue usando o template de [Bug Report](https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C/issues/new?template=bug_report.md)
3. Forneça o máximo de detalhes possível:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs. atual
   - Screenshots (se aplicável)
   - Ambiente (OS, navegador, versão do Node)

### Sugerindo Features

Tem uma ideia para melhorar o projeto?

1. Verifique se a feature já não foi sugerida nas [Issues](https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C/issues)
2. Crie uma nova issue usando o template de [Feature Request](https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C/issues/new?template=feature_request.md)
3. Descreva:
   - O problema que a feature resolveria
   - Como você imagina que funcionaria
   - Alternativas consideradas

### Contribuindo com Código

1. **Fork o repositório**
   ```bash
   git clone https://github.com/SEU_USUARIO/PORTFOLIO_JONH_C.git
   cd PORTFOLIO_JONH_C
   ```

2. **Crie uma branch para sua feature**
   ```bash
   git checkout -b feature/minha-feature
   # ou
   git checkout -b fix/correcao-bug
   ```

3. **Faça suas alterações**
   - Siga o padrão de código existente
   - Adicione comentários onde necessário
   - Mantenha commits pequenos e descritivos

4. **Teste suas alterações**
   ```bash
   npm run lint    # Verifica erros de lint
   npm run build   # Testa o build
   npm run test    # Executa testes (quando disponíveis)
   ```

5. **Commit suas mudanças**
   ```bash
   git commit -m "feat: adiciona nova funcionalidade X"
   ```
   
   Use prefixos convencionais:
   - `feat:` - Nova feature
   - `fix:` - Correção de bug
   - `docs:` - Documentação
   - `style:` - Formatação
   - `refactor:` - Refatoração
   - `test:` - Testes
   - `chore:` - Manutenção

6. **Push para seu fork**
   ```bash
   git push origin feature/minha-feature
   ```

7. **Abra um Pull Request**
   - Use o template de PR
   - Descreva claramente suas mudanças
   - Referencie issues relacionadas (ex: `Closes #123`)

## 📝 Padrões de Código

### TypeScript/React

- Use TypeScript para tipagem
- Siga as convenções do ESLint configurado
- Componentes devem ser funcionais (quando possível)
- Use hooks do React apropriadamente

### Commits

Siga o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

Exemplos:
- `feat(components): adiciona componente de loading`
- `fix(seo): corrige meta tags`
- `docs(readme): atualiza instruções de instalação`

## ✅ Checklist antes de enviar PR

- [ ] Código segue os padrões do projeto
- [ ] Testes passam localmente
- [ ] Lint não retorna erros
- [ ] Build funciona corretamente
- [ ] Documentação atualizada (se necessário)
- [ ] Commits seguem o padrão convencional
- [ ] PR tem descrição clara

## 🎯 Áreas que Precisam de Contribuição

- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Melhorias de acessibilidade
- [ ] Otimizações de performance
- [ ] Documentação adicional
- [ ] Traduções (i18n)

## 📞 Dúvidas?

Se tiver dúvidas, abra uma issue ou entre em contato!

---

Obrigado por contribuir! 🙏
