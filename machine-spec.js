describe('Memory', function() {
    describe('Construct array, allocate and add vars', function() {
        it('Initial state', function() {
            let m = new Machine();

            expect(m.memory.length).toEqual(256);
            expect(m.memsize).toEqual(256);
            expect(m.bitness).toEqual(8);
            expect(m.variables.length).toEqual(0);

            for (let i = 0; i < m.memsize; ++i) {
                expect(m.memory[i].state).toEqual(UNALLOCATED);
            }
        });

        it('Allocates', function(){
            let m = new Machine();
            const addr = m.allocate(m.memsize);

            expect(addr).toEqual(0);

            for (let i = 0; i < m.memsize; ++i) {
                expect(m.memory[i].state).toEqual(ALLOCATED);
            }

            expect(function(){m.allocate(1);}).toThrow("Can't allocate 1");
        });

        it('Add variables', function() {
            let m = new Machine();
            const addr = m.allocate(4);

            m.variables.push(new Variable('x', 'int', addr, 4, 0));

            expect(m.variableExists('x')).toBe(true);
            expect(m.getVariable('x').addr).toEqual(addr);
        });
    });
});
